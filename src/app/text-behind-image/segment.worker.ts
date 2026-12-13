import { FilesetResolver, ImageSegmenter } from "@mediapipe/tasks-vision";

let segmenter: ImageSegmenter | null = null;

async function loadModel() {
  if (segmenter) return segmenter;

  const response = await fetch("/models/selfie_segmenter.tflite");
  if (!response.ok || !response.body) {
    throw new Error(`Could not download the segmentation model (${response.status}).`);
  }

  const contentLength = Number(response.headers.get("content-length") || 0);
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.byteLength;

    if (contentLength) {
      postMessage({
        type: "progress",
        stage: "Downloading model",
        progress: Math.min(95, Math.round((received / contentLength) * 100)),
      });
    }
  }

  const modelBuffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    modelBuffer.set(chunk, offset);
    offset += chunk.byteLength;
  }

  postMessage({ type: "progress", stage: "Loading AI runtime", progress: 96 });
  const vision = await FilesetResolver.forVisionTasks("/models/vision_wasm");
  segmenter = await ImageSegmenter.createFromOptions(vision, {
    baseOptions: {
      modelAssetBuffer: modelBuffer,
      delegate: "CPU",
    },
    runningMode: "IMAGE",
    outputConfidenceMasks: true,
  });

  postMessage({ type: "progress", stage: "Model ready", progress: 100 });
  return segmenter;
}

self.onmessage = async (event: MessageEvent) => {
  const { type, bitmap } = event.data as {
    type: string;
    bitmap?: ImageBitmap;
  };

  if (type !== "segment" || !bitmap) return;

  try {
    const model = await loadModel();
    const result = model.segment(bitmap);
    const mask = result.confidenceMasks?.[0];

    if (!mask) {
      bitmap.close();
      throw new Error("The segmentation model did not return a foreground mask.");
    }

    const data = mask.getAsFloat32Array().slice();
    const width = mask.width;
    const height = mask.height;
    mask.close();
    bitmap.close();

    const workerScope = globalThis as unknown as {
      postMessage(message: unknown, transfer?: Transferable[]): void;
    };
    workerScope.postMessage(
      {
        type: "result",
        data: data.buffer,
        maskWidth: width,
        maskHeight: height,
      },
      [data.buffer],
    );
  } catch (error) {
    if (typeof bitmap.close === "function") bitmap.close();
    postMessage({
      type: "error",
      message:
        error instanceof Error
          ? error.message
          : "The foreground could not be isolated.",
    });
  }
};
