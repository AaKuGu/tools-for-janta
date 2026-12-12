"use client";
import { useEffect, useRef, useState } from "react";

type Layer = { id: number; text: string; x: number; y: number; size: number; rotation: number; color: string; second: string; gradient: boolean; outline: boolean; shadow: boolean; front: boolean; font: string; opacity: number };
const initial: Layer = {id:1,text:"EXPLORE",x:50,y:40,size:16,rotation:0,color:"#ffffff",second:"#facc15",gradient:false,outline:false,shadow:false,front:false,font:"Arial",opacity:100};
const field = "w-full rounded border border-gray-600 bg-gray-800 p-2 text-white";
function load(file: File): Promise<HTMLImageElement> {
 return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file);const image=new Image();image.onload=()=>{URL.revokeObjectURL(url);resolve(image)};image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("Unable to read image"))};image.src=url;});
}
export default function DepthEditor(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [photo,setPhoto]=useState<HTMLImageElement|null>(null);
 const [mask,setMask]=useState<HTMLImageElement|null>(null);
 const [layers,setLayers]=useState<Layer[]>([initial]);
 const [selected,setSelected]=useState(1);
 const [past,setPast]=useState<Layer[][]>([]);
 const [future,setFuture]=useState<Layer[][]>([]);
 const [error,setError]=useState("");
 const drag=useRef<{id:number;x:number;y:number;before:Layer[]}|null>(null);
 const layer=layers.find(l=>l.id===selected);
 const width=photo?Math.min(photo.naturalWidth,4096):1000;
 const height=photo?Math.max(1,Math.round(photo.naturalHeight*width/photo.naturalWidth)):750;
 function commit(next:Layer[]){setPast(p=>[...p.slice(-49),layers]);setFuture([]);setLayers(next);}
 function patch(p:Partial<Layer>){commit(layers.map(l=>l.id===selected?{...l,...p}:l));}
 function undo(){if(!past.length)return;setFuture(f=>[layers,...f]);setLayers(past[past.length-1]);setPast(p=>p.slice(0,-1));}
 function redo(){if(!future.length)return;setPast(p=>[...p,layers]);setLayers(future[0]);setFuture(f=>f.slice(1));}
 useEffect(()=>{
 const c=canvas.current;const ctx=c?.getContext("2d");if(!c||!ctx)return;
 ctx.clearRect(0,0,width,height);
 if(photo)ctx.drawImage(photo,0,0,width,height);else{const g=ctx.createLinearGradient(0,0,0,height);g.addColorStop(0,"#24465c");g.addColorStop(1,"#a7c5cf");ctx.fillStyle=g;ctx.fillRect(0,0,width,height);}
 function draw(l:Layer){if(!ctx)return;ctx.save();ctx.translate(l.x*width/100,l.y*height/100);ctx.rotate(l.rotation*Math.PI/180);ctx.font="900 "+l.size*width/100+"px "+l.font;ctx.textAlign="center";ctx.textBaseline="middle";ctx.globalAlpha=l.opacity/100;ctx.fillStyle=l.color;if(l.gradient){const w=ctx.measureText(l.text).width;const g=ctx.createLinearGradient(-w/2,0,w/2||1,0);g.addColorStop(0,l.color);g.addColorStop(1,l.second);ctx.fillStyle=g;}if(l.shadow){ctx.shadowColor="#0009";ctx.shadowBlur=width*.012;ctx.shadowOffsetY=width*.006;}if(l.outline){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=Math.max(1,width*.003);ctx.strokeText(l.text,0,0);}else ctx.fillText(l.text,0,0);ctx.restore();}
 layers.filter(l=>!l.front).forEach(draw);
 if(mask)ctx.drawImage(mask,0,0,width,height);else if(!photo){ctx.fillStyle="#344c59";ctx.beginPath();ctx.moveTo(0,height);ctx.lineTo(width*.38,height*.25);ctx.lineTo(width*.65,height*.7);ctx.lineTo(width*.76,height*.5);ctx.lineTo(width,height);ctx.fill();}
 layers.filter(l=>l.front).forEach(draw);
 },[photo,mask,layers,width,height]);
 async function upload(file:File|undefined,foreground:boolean){if(!file)return;try{if(file.size>25*1024*1024)throw new Error("Choose an image under 25 MB.");const img=await load(file);if(foreground){if(!photo)throw new Error("Upload the original photo first.");if(img.naturalWidth!==photo.naturalWidth||img.naturalHeight!==photo.naturalHeight)throw new Error("Foreground must match the original photo dimensions.");setMask(img);}else{setPhoto(img);setMask(null);}setError("");}catch(e){setError(e instanceof Error?e.message:"Image upload failed");}}
 function exportImage(){canvas.current?.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="toolnull-depth.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},"image/png");}
 function add(){const id=Date.now();commit([...layers,{...initial,id,text:"YOUR TEXT",front:true}]);setSelected(id);}
 return <section className="rounded-xl bg-gray-950 p-4 text-white">
 <div className="mb-4 flex flex-wrap gap-3"><button onClick={undo} disabled={!past.length}>Undo</button><button onClick={redo} disabled={!future.length}>Redo</button><button onClick={add}>+ Add text</button><button className="ml-auto rounded bg-yellow-400 px-4 py-2 font-bold text-black" onClick={exportImage}>Export PNG</button></div>
 <div className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)_240px]">
 <aside className="space-y-3"><label className="block">Original photo<input className={field} type="file" accept="image/*" onChange={e=>void upload(e.target.files?.[0],false)}/></label><label className="block">Transparent foreground PNG<input className={field} type="file" accept="image/png" onChange={e=>void upload(e.target.files?.[0],true)}/></label><p className="text-xs text-gray-300">For uploaded photos, supply a matching transparent subject cutout to create the depth effect. Automatic removal is not included yet.</p>{error&&<p role="alert">{error}</p>}<h2 className="font-bold">Layers</h2>{layers.map(l=><button key={l.id} onClick={()=>setSelected(l.id)} className={field+" text-left "+(l.id===selected?"ring-2 ring-yellow-400":"")}>{l.text||"Empty text"}</button>)}</aside>
 <div className="flex min-w-0 items-start justify-center bg-gray-900 p-2"><div className="relative w-full"><canvas ref={canvas} width={width} height={height} className="block h-auto w-full"/>{layers.map(l=><button key={l.id} aria-label={"Select "+l.text} onDoubleClick={()=>document.getElementById("depth-text")?.focus()} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setSelected(l.id);drag.current={id:l.id,x:e.clientX,y:e.clientY,before:layers};}} onPointerMove={e=>{const d=drag.current;const rect=canvas.current?.getBoundingClientRect();if(!d||d.id!==l.id||!rect)return;const dx=(e.clientX-d.x)*100/rect.width,dy=(e.clientY-d.y)*100/rect.height;setLayers(d.before.map(a=>a.id===d.id?{...a,x:Math.max(0,Math.min(100,a.x+dx)),y:Math.max(0,Math.min(100,a.y+dy))}:a));}} onPointerUp={()=>{const d=drag.current;if(d){setPast(p=>[...p.slice(-49),d.before]);setFuture([]);drag.current=null;}}} onPointerCancel={()=>{drag.current=null;}} style={{left:l.x+"%",top:l.y+"%",width:Math.min(95,Math.max(12,l.text.length*l.size*.58))+"%",height:Math.max(5,l.size*width/height)+"%",transform:"translate(-50%,-50%) rotate("+l.rotation+"deg)"}} className={"absolute touch-none cursor-move border "+(selected===l.id?"border-yellow-400":"border-transparent")}/>)}</div></div>
 <aside className="space-y-3">{layer&&<><label className="block">Text<input id="depth-text" className={field} value={layer.text} onChange={e=>patch({text:e.target.value})}/></label><label className="block">Font<select className={field} value={layer.font} onChange={e=>patch({font:e.target.value})}>{["Arial","Georgia","Impact","Courier New","Verdana"].map(f=><option key={f}>{f}</option>)}</select></label>{(["size","rotation","opacity"] as const).map(k=><label className="block" key={k}>{k}: {layer[k]}<input className="w-full" type="range" min={k==="rotation"?-180:k==="size"?2:0} max={k==="rotation"?180:k==="size"?40:100} value={layer[k]} onChange={e=>patch({[k]:Number(e.target.value)})}/></label>)}<label className="block">Color <input type="color" value={layer.color} onChange={e=>patch({color:e.target.value})}/></label><label className="block">Gradient end <input type="color" value={layer.second} onChange={e=>patch({second:e.target.value})}/></label>{(["gradient","outline","shadow","front"] as const).map(k=><label className="block" key={k}><input type="checkbox" checked={layer[k]} onChange={e=>patch({[k]:e.target.checked})}/> {k==="front"?"In front of subject":k}</label>)}<label className="block">Preset<select className={field} defaultValue="" onChange={e=>{if(e.target.value==="cinema")patch({font:"Impact",shadow:true,outline:false,gradient:false});if(e.target.value==="editorial")patch({font:"Georgia",outline:true,shadow:false,gradient:false});if(e.target.value==="sunset")patch({gradient:true,color:"#f97316",second:"#fde68a",outline:false});}}><option value="">Choose preset</option><option value="cinema">Cinema</option><option value="editorial">Editorial</option><option value="sunset">Sunset</option></select></label><button onClick={()=>commit(layers.filter(l=>l.id!==selected))}>Delete layer</button></>}</aside>
 </div></section>;
}
