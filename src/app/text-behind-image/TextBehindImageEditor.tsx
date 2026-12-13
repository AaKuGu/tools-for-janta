"use client";

import "@fontsource/anton/400.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/oswald/400.css";
import "@fontsource/oswald/700.css";

import { ChangeEvent, PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";

type TextSettings = {
  text: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  color: string;
  opacity: number;
  rotation: number;
};

type Interaction = "drag" | "resize" | "rotate" | null;

const DEFAULT_TEXT: TextSettings = {
  text: "CREATE",
  x: 160,
  y: 180,
  width: 700,
  fontSize: 150,
  fontFamily: "Arial",
  fontWeight: 800,
  color: "#ffffff",
  opacity: 100,
  rotation: 0,
};

function rotatePoint(x: number, y: number, cx: number, cy: number, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = x - cx;
  const dy = y - cy;
  return { x: cx + dx * cos - dy * sin, y: cy + dx * sin + dy * cos };
}

function getTextHeight(text: TextSettings) {
  const lines = text.text.split("\n").length;
  return text.fontSize * 1.08 * lines;
}

export default function TextBehindImageEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const sourceRef = useRef<HTMLImageElement | null>(null);
  const foregroundRef = useRef<HTMLCanvasElement | null>(null);
  const interactionRef = useRef<Interaction>(null);
  const beforeInteractionRef = useRef<TextSettings | null>(null);
  const resizeCornerRef = useRef({ x: 1, y: 1 });
  const pointerStartRef = useRef({ x: 0, y: 0, width: 0, fontSize: 0, angle: 0 });
  const jobRef = useRef(0);
  const objectUrlRef = useRef<string | null>(null);

  const [imageName, setImageName] = useState("");
  const [hasImage, setHasImage] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const [text, setText] = useState<TextSettings>(DEFAULT_TEXT);
  const [undoStack, setUndoStack] = useState<TextSettings[]>([]);
  const [redoStack, setRedoStack] = useState<TextSettings[]>([]);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [maskReady, setMaskReady] = useState(false);
  const [selected, setSelected] = useState(true);

  function pushUndo(snapshot: TextSettings) {
    setUndoStack((current) => [...current.slice(-29), snapshot]);
    setRedoStack([]);
  }

  function updateText(next: TextSettings) {
    setText(next);
  }

  function commitText(next: TextSettings) {
    pushUndo(text);
    setText(next);
  }

  function undo() {
    setUndoStack((stack) => {
      if (!stack.length) return stack;
      const previous = stack[stack.length - 1];
      setRedoStack((redo) => [...redo.slice(-29), text]);
      setText(previous);
      return stack.slice(0, -1);
    });
  }

  function redo() {
    setRedoStack((stack) => {
      if (!stack.length) return stack;
      const next = stack[stack.length - 1];
      setUndoStack((undo) => [...undo.slice(-29), text]);
      setText(next);
      return stack.slice(0, -1);
    });
  }

  function reset() {
    const resetText = {
      ...DEFAULT_TEXT,
      x: dimensions.width * 0.14,
      y: dimensions.height * 0.42,
      width: dimensions.width * 0.72,
      fontSize: Math.round(dimensions.width * 0.125),
    };
    commitText(resetText);
  }

  function buildForeground(image: HTMLImageElement, data: Float32Array, maskWidth: number, maskHeight: number) {
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const foreground = document.createElement("canvas");
    foreground.width = width;
    foreground.height = height;

    const foregroundContext = foreground.getContext("2d", { willReadFrequently: false });
    if (!foregroundContext) throw new Error("Canvas 2D is unavailable in this browser.");

    foregroundContext.drawImage(image, 0, 0, width, height);

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = maskWidth;
    maskCanvas.height = maskHeight;
    const maskContext = maskCanvas.getContext("2d", { willReadFrequently: true });
    if (!maskContext) throw new Error("Could not create the foreground mask.");

    const maskImage = maskContext.createImageData(maskWidth, maskHeight);
    for (let index = 0; index < data.length; index += 1) {
      const confidence = Math.max(0, Math.min(1, data[index]));
      const alpha = confidence > 0.42 ? Math.min(255, Math.round((confidence - 0.42) * 440)) : 0;
      maskImage.data[index * 4] = 255;
      maskImage.data[index * 4 + 1] = 255;
      maskImage.data[index * 4 + 2] = 255;
      maskImage.data[index * 4 + 3] = alpha;
    }
    maskContext.putImageData(maskImage, 0, 0);

    foregroundContext.globalCompositeOperation = "destination-in";
    foregroundContext.imageSmoothingEnabled = true;
    foregroundContext.imageSmoothingQuality = "high";
    foregroundContext.drawImage(maskCanvas, 0, 0, width, height);
    foregroundContext.globalCompositeOperation = "source-over";

    foregroundRef.current = foreground;
    setMaskReady(true);
  }

  function getWorker() {
    if (workerRef.current) return workerRef.current;
    const worker = new Worker(new URL("./segment.worker.ts", import.meta.url), { type: "module" });
    workerRef.current = worker;
    return worker;
  }

  async function segmentOnMainThread(image: HTMLImageElement, jobId: number) {
    try {
      setProgressLabel("Loading WebKit-compatible AI runtime");
      setProgress(20);
      const [{ FilesetResolver, ImageSegmenter }, modelResponse] = await Promise.all([
        import("@mediapipe/tasks-vision"),
        fetch("/models/selfie_segmenter.tflite"),
      ]);

      if (!modelResponse.ok) throw new Error(`Could not download the segmentation model (${modelResponse.status}).`);
      const modelBuffer = new Uint8Array(await modelResponse.arrayBuffer());
      const vision = await FilesetResolver.forVisionTasks("/models/vision_wasm");
      setProgress(90);
      const segmenter = await ImageSegmenter.createFromOptions(vision, {
        baseOptions: { modelAssetBuffer: modelBuffer, delegate: "CPU" },
        runningMode: "IMAGE",
        outputConfidenceMasks: true,
      });
      if (jobRef.current !== jobId) {
        segmenter.close();
        return;
      }
      const result = segmenter.segment(image);
      const mask = result.confidenceMasks?.[0];
      if (!mask) {
        segmenter.close();
        throw new Error("The segmentation model did not return a foreground mask.");
      }
      const data = mask.getAsFloat32Array().slice();
      const width = mask.width;
      const height = mask.height;
      mask.close();
      segmenter.close();
      if (jobRef.current !== jobId) return;
      buildForeground(image, data, width, height);
      setProgress(100);
      setProgressLabel("Foreground ready");
      setProcessing(false);
    } catch (fallbackError) {
      if (jobRef.current !== jobId) return;
      setProcessing(false);
      setError(fallbackError instanceof Error ? fallbackError.message : "Foreground segmentation failed.");
    }
  }

  async function segmentImage(image: HTMLImageElement, jobId: number) {
    setProcessing(true);
    setError("");
    setProgress(2);
    setProgressLabel("Preparing image");

    try {
      const bitmap = await createImageBitmap(image);
      const worker = getWorker();

      worker.onmessage = (event: MessageEvent) => {
        const message = event.data as {
          type: string;
          progress?: number;
          stage?: string;
          data?: ArrayBuffer;
          maskWidth?: number;
          maskHeight?: number;
          message?: string;
        };

        if (jobRef.current !== jobId) return;

        if (message.type === "progress") {
          setProgress(message.progress || 0);
          setProgressLabel(message.stage || "Processing");
          return;
        }

        if (message.type === "error") {
          if (message.message?.includes("document")) {
            void segmentOnMainThread(image, jobId);
            return;
          }
          setProcessing(false);
          setError(message.message || "Foreground segmentation failed.");
          return;
        }

        if (message.type === "result" && message.data && message.maskWidth && message.maskHeight) {
          const data = new Float32Array(message.data);
          buildForeground(image, data, message.maskWidth, message.maskHeight);
          setProgress(100);
          setProgressLabel("Foreground ready");
          setProcessing(false);
        }
      };

      worker.postMessage({ type: "segment", bitmap }, [bitmap]);
    } catch (segmentError) {
      setProcessing(false);
      setError(segmentError instanceof Error ? segmentError.message : "Foreground segmentation failed.");
    }
  }

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setError("Please use an image smaller than 25 MB.");
      return;
    }

    setError("");
    setMaskReady(false);
    setProcessing(false);

    const jobId = ++jobRef.current;
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    const image = new Image();
    image.decoding = "async";

    image.onload = async () => {
      if (image.naturalWidth * image.naturalHeight > 40_000_000) {
        URL.revokeObjectURL(url);
        setError("Please use an image under 40 megapixels for reliable browser processing.");
        return;
      }

      if (jobRef.current !== jobId) {
        URL.revokeObjectURL(url);
        return;
      }
      if (sourceRef.current) sourceRef.current.src = "";
      sourceRef.current = image;
      foregroundRef.current = null;
      setHasImage(true);
      setImageName(file.name);
      setDimensions({ width: image.naturalWidth, height: image.naturalHeight });

      const nextText = {
        ...DEFAULT_TEXT,
        x: image.naturalWidth * 0.14,
        y: image.naturalHeight * 0.42,
        width: image.naturalWidth * 0.72,
        fontSize: Math.round(image.naturalWidth * 0.125),
      };
      setText(nextText);
      setUndoStack([]);
      setRedoStack([]);
      await segmentImage(image, jobId);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError("This image could not be decoded. Try another JPG, PNG or WebP file.");
    };
    image.src = url;
  }

  function drawText(context: CanvasRenderingContext2D, settings: TextSettings, includeSelection = false) {
    const height = getTextHeight(settings);
    const centerX = settings.x + settings.width / 2;
    const centerY = settings.y + height / 2;
    const angle = (settings.rotation * Math.PI) / 180;

    context.save();
    context.translate(centerX, centerY);
    context.rotate(angle);
    context.globalAlpha = settings.opacity / 100;
    context.fillStyle = settings.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `${settings.fontWeight} ${settings.fontSize}px ${settings.fontFamily}`;

    const lines = settings.text.split("\n");
    const lineHeight = settings.fontSize * 1.08;
    lines.forEach((line, index) => {
      if (!includeSelection) context.fillText(line || " ", 0, (index - (lines.length - 1) / 2) * lineHeight);
    });

    context.globalAlpha = 1;

    if (includeSelection) {
      context.strokeStyle = "#a78bfa";
      context.lineWidth = Math.max(2, settings.fontSize * 0.018);
      context.setLineDash([10, 8]);
      context.strokeRect(-settings.width / 2, -height / 2, settings.width, height);
      context.setLineDash([]);

      context.fillStyle = "#ffffff";
      context.strokeStyle = "#7c3aed";
      context.lineWidth = 3;
      const handleSize = 14 * context.canvas.width / Math.max(1, context.canvas.getBoundingClientRect().width);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const x = sx * settings.width / 2 - handleSize / 2;
          const y = sy * height / 2 - handleSize / 2;
          context.fillRect(x, y, handleSize, handleSize);
          context.strokeRect(x, y, handleSize, handleSize);
        }
      }

      context.beginPath();
      context.moveTo(0, -height / 2);
      context.lineTo(0, -height / 2 - Math.max(35, settings.fontSize * 0.25));
      context.strokeStyle = "#a78bfa";
      context.lineWidth = 3;
      context.stroke();
      context.beginPath();
      context.arc(0, -height / 2 - Math.max(35, settings.fontSize * 0.25), Math.max(10, settings.fontSize * 0.06), 0, Math.PI * 2);
      context.fillStyle = "#ffffff";
      context.strokeStyle = "#7c3aed";
      context.fill();
      context.stroke();
    }

    context.restore();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = sourceRef.current;
    if (!canvas || !image) return;

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    drawText(context, text);
    if (foregroundRef.current) context.drawImage(foregroundRef.current, 0, 0, canvas.width, canvas.height);
    if (selected) drawText(context, text, true);
  }, [text, selected, maskReady, dimensions]);

  useEffect(() => () => {
    jobRef.current += 1;
    workerRef.current?.terminate();
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
  }, []);

  function canvasPoint(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function rotatedBounds(settings: TextSettings) {
    const height = getTextHeight(settings);
    const cx = settings.x + settings.width / 2;
    const cy = settings.y + height / 2;
    return { cx, cy, height };
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!sourceRef.current) return;
    const point = canvasPoint(event);
    const { cx, cy, height } = rotatedBounds(text);
    const angle = (text.rotation * Math.PI) / 180;

    const rotateX = 0;
    const rotateY = -height / 2 - Math.max(35, text.fontSize * 0.25);
    const localRotate = rotatePoint(cx + rotateX, cy + rotateY, cx, cy, angle);
    const rotateDistance = Math.hypot(point.x - localRotate.x, point.y - localRotate.y);

    const corners = [-1, 1].flatMap(x => [-1, 1].map(y => {
      const p = rotatePoint(cx + x * text.width / 2, cy + y * height / 2, cx, cy, angle);
      return { x, y, distance: Math.hypot(point.x - p.x, point.y - p.y) };
    })).sort((a, b) => a.distance - b.distance);
    const resizeDistance = corners[0].distance;
    resizeCornerRef.current = corners[0];

    const inverse = rotatePoint(point.x, point.y, cx, cy, -angle);
    const inside = inverse.x >= text.x && inverse.x <= text.x + text.width && inverse.y >= text.y && inverse.y <= text.y + height;

    if (rotateDistance < Math.max(28, text.fontSize * 0.12)) {
      interactionRef.current = "rotate";
    } else if (resizeDistance < Math.max(28, 20 * dimensions.width / event.currentTarget.getBoundingClientRect().width)) {
      interactionRef.current = "resize";
    } else if (inside) {
      interactionRef.current = "drag";
    } else {
      setSelected(false);
      return;
    }

    setSelected(true);
    beforeInteractionRef.current = { ...text };
    pointerStartRef.current = {
      x: point.x,
      y: point.y,
      width: text.width,
      fontSize: text.fontSize,
      angle: Math.atan2(point.y - cy, point.x - cx),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!interactionRef.current) return;
    const point = canvasPoint(event);
    const start = pointerStartRef.current;
    const current = beforeInteractionRef.current;
    if (!current) return;

    if (interactionRef.current === "drag") {
      const height = getTextHeight(current);
      const nextX = Math.max(0, Math.min(dimensions.width - current.width, current.x + point.x - start.x));
      const nextY = Math.max(0, Math.min(dimensions.height - height, current.y + point.y - start.y));
      updateText({ ...current, x: nextX, y: nextY });
      return;
    }

    if (interactionRef.current === "resize") {
      const angle = current.rotation * Math.PI / 180;
      const dx = point.x - start.x;
      const dy = point.y - start.y;
      const localX = dx * Math.cos(angle) + dy * Math.sin(angle);
      const localY = -dx * Math.sin(angle) + dy * Math.cos(angle);
      const corner = resizeCornerRef.current;
      const h = getTextHeight(current);
      const delta = (localX * corner.x * start.width + localY * corner.y * h) * start.width / (start.width ** 2 + h ** 2);
      const nextWidth = Math.max(dimensions.width * 0.12, Math.min(dimensions.width, start.width + delta));
      const nextFontSize = Math.max(18, Math.min(dimensions.height, start.fontSize * (nextWidth / start.width)));
      updateText({
        ...current,
        width: Math.round(nextWidth),
        fontSize: Math.round(nextFontSize),
        x: current.x + (current.width - nextWidth) / 2,
        y: current.y + (h - getTextHeight({...current, fontSize: Math.round(nextFontSize)})) / 2,
      });
      return;
    }

    const { cx, cy } = rotatedBounds(current);
    const angle = Math.atan2(point.y - cy, point.x - cx) - start.angle;
    updateText({ ...current, rotation: current.rotation + (angle * 180) / Math.PI });
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!interactionRef.current) return;
    const before = beforeInteractionRef.current;
    if (before && (before.x !== text.x || before.y !== text.y || before.width !== text.width || before.fontSize !== text.fontSize || before.rotation !== text.rotation)) {
      pushUndo(before);
    }
    interactionRef.current = null;
    beforeInteractionRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  async function loadSample() {
    try {
      setError("");
      const response = await fetch("/sample-person.png");
      if (!response.ok) throw new Error("The sample image could not be loaded.");
      const blob = await response.blob();
      const file = new File([blob], "sample-person.png", { type: "image/png" });
      const target = { files: [file] } as unknown as HTMLInputElement;
      await handleUpload({ target } as unknown as ChangeEvent<HTMLInputElement>);
    } catch (sampleError) {
      setError(sampleError instanceof Error ? sampleError.message : "The sample image could not be loaded.");
    }
  }

  async function download() {
    if (!sourceRef.current) return;
    await document.fonts.ready;
    const image = sourceRef.current;
    const output = document.createElement("canvas");
    output.width = image.naturalWidth;
    output.height = image.naturalHeight;
    const context = output.getContext("2d", { alpha: false });
    if (!context) {
      setError("PNG export is unavailable in this browser.");
      return;
    }

    context.drawImage(image, 0, 0, output.width, output.height);
    drawText(context, text);
    if (foregroundRef.current) context.drawImage(foregroundRef.current, 0, 0, output.width, output.height);

    try {
      const url = output.toDataURL("image/png", 1);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${imageName.replace(/\.[^.]+$/, "") || "toolnull"}-text-behind-image.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError("The PNG could not be created. Try a smaller image.");
    }
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#0d0d12] text-white">
      <div className="mx-auto max-w-[1500px] px-3 py-4 sm:px-5 lg:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Creator tool</p>
            <h1 className="mt-1 text-xl font-bold sm:text-2xl">Text Behind Image Maker</h1>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <div className="mr-1 flex items-center gap-1 rounded-lg border border-white/10 p-1" aria-label="Canvas zoom">
              <button type="button" aria-label="Zoom out" onClick={() => setZoom((current) => Math.max(0.5, Math.round((current - 0.25) * 100) / 100))} className="h-8 w-8 rounded-md text-lg leading-none hover:bg-white/10">−</button>
              <button type="button" aria-label="Fit canvas to screen" onClick={() => setZoom(1)} className="h-8 px-2 text-xs font-semibold hover:bg-white/10">{Math.round(zoom * 100)}%</button>
              <button type="button" aria-label="Zoom in" onClick={() => setZoom((current) => Math.min(3, Math.round((current + 0.25) * 100) / 100))} className="h-8 w-8 rounded-md text-lg leading-none hover:bg-white/10">+</button>
            </div>
            <button type="button" onClick={undo} disabled={!undoStack.length} className="rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold disabled:opacity-40 sm:px-3 sm:text-sm">Undo</button>
            <button type="button" onClick={redo} disabled={!redoStack.length} className="rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold disabled:opacity-40 sm:px-3 sm:text-sm">Redo</button>
            <button type="button" onClick={() => fileInputRef.current?.click()} className="rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold sm:px-3 sm:text-sm">Replace</button>
            <button type="button" onClick={download} disabled={!hasImage || processing} className="rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold disabled:opacity-40 sm:px-4 sm:py-2.5 sm:text-sm">Download PNG</button>
          </div>
        </div>

        {error && <div role="alert" className="mb-4 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div>}

        <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="order-2 rounded-xl border border-white/10 bg-[#16161f] p-4 lg:order-1">
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Text</span>
                <textarea value={text.text} onChange={(event) => { const value = event.target.value; commitText({ ...text, text: value }); }} rows={3} className="w-full resize-none rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-2 text-base outline-none focus:border-violet-400" />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Font</span>
                <select value={text.fontFamily} onChange={(event) => {
                  const fontFamily = event.target.value;
                  const fontWeight = fontFamily === "Anton" || fontFamily === "Bebas Neue" ? 400 : text.fontWeight;
                  commitText({ ...text, fontFamily, fontWeight });
                }} className="w-full rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-2.5 outline-none">
                  <option value="Anton">Anton</option>
                  <option value="Bebas Neue">Bebas Neue</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Poppins">Poppins</option>
                  <option value="Oswald">Oswald</option>
                  <option value="Arial">Arial</option>
                  <option value="Impact">Impact</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Trebuchet MS">Trebuchet</option>
                  <option value="Times New Roman">Times</option>
                  <option value="Courier New">Monospace</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Size</span>
                  <input type="number" min="18" max={dimensions.height} value={text.fontSize} onChange={(event) => commitText({ ...text, fontSize: Math.max(18, Number(event.target.value) || 18) })} className="w-full rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-2.5 outline-none" />
                </label>
                <label>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Weight</span>
                  <select value={text.fontWeight} onChange={(event) => commitText({ ...text, fontWeight: Number(event.target.value) })} className="w-full rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-2.5 outline-none">
                    {text.fontFamily === "Anton" || text.fontFamily === "Bebas Neue" ? (
                      <option value="400">Regular</option>
                    ) : text.fontFamily === "Oswald" ? (
                      <><option value="400">Regular</option><option value="700">Bold</option></>
                    ) : text.fontFamily === "Montserrat" || text.fontFamily === "Poppins" ? (
                      <><option value="400">Regular</option><option value="700">Bold</option><option value="800">Extra bold</option></>
                    ) : (
                      <><option value="400">Regular</option><option value="600">Semibold</option><option value="700">Bold</option><option value="800">Extra bold</option><option value="900">Black</option></>
                    )}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-[1fr_88px] gap-3">
                <label>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Color</span>
                  <input type="color" value={text.color} onChange={(event) => commitText({ ...text, color: event.target.value })} className="h-11 w-full cursor-pointer rounded-lg border border-white/10 bg-[#0d0d12] p-1" />
                </label>
                <label>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">Opacity</span>
                  <input type="number" min="10" max="100" value={text.opacity} onChange={(event) => commitText({ ...text, opacity: Math.max(10, Math.min(100, Number(event.target.value) || 100)) })} className="h-11 w-full rounded-lg border border-white/10 bg-[#0d0d12] px-3 outline-none" />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-400"><span>Rotation</span><span>{Math.round(text.rotation)}°</span></span>
                <input type="range" min="-180" max="180" value={text.rotation} onChange={(event) => commitText({ ...text, rotation: Number(event.target.value) })} className="w-full accent-violet-500" />
              </label>

              <button type="button" onClick={reset} disabled={!hasImage} className="w-full rounded-lg border border-white/10 px-3 py-2.5 text-sm font-semibold disabled:opacity-40">Reset text</button>
            </div>
          </aside>

          <section className="relative order-1 min-h-[420px] rounded-xl border border-white/10 bg-[#09090d] p-3 lg:order-2 sm:min-h-[520px]">
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="sr-only" />

            {!hasImage ? (
              <div className="flex min-h-[400px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-white/20 bg-white/[0.02] px-6 text-center sm:min-h-[500px]">
                <button type="button" onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600/20 text-2xl text-violet-300">+</span>
                  <span className="mt-5 text-lg font-bold">Upload an image</span>
                  <span className="mt-2 text-sm text-zinc-400">JPG, PNG or WebP · Up to 25 MB</span>
                </button>
                <button type="button" onClick={() => void loadSample()} className="mt-4 rounded-lg border border-violet-400/30 px-4 py-2 text-sm font-semibold text-violet-200">Try the sample</button>
              </div>
            ) : (
              <div className="flex h-full min-h-[400px] items-center justify-center overflow-auto sm:min-h-[500px]">
                <canvas ref={canvasRef} style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? "100%" : "none" }} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp} className="max-h-[72vh] max-w-full cursor-move touch-none rounded-md object-contain" />
              </div>
            )}

            {processing && (
              <div className="absolute inset-x-4 bottom-4 rounded-lg border border-violet-400/20 bg-[#111118]/95 px-4 py-3">
                <div className="mb-2 flex justify-between text-xs text-zinc-300"><span>{progressLabel}</span><span>{progress}%</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-violet-500 transition-[width]" style={{ width: `${progress}%` }} /></div>
              </div>
            )}
          </section>
        </div>

        {imageName && <p className="mt-3 text-xs text-zinc-500">{imageName} · {dimensions.width} × {dimensions.height}px · {maskReady ? "Foreground ready" : "Original image"}</p>}
      </div>
    </div>
  );
}
