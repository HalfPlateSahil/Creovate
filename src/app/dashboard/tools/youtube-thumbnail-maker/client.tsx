"use client";

import React, { useRef, useState, useEffect } from "react";
import { Download, Eraser, Image as ImageIcon, LoaderCircle, Paintbrush, Sparkles, Upload, WandSparkles, Trash2, Youtube } from "lucide-react";
import { puterEditImage, puterGenerateImage } from "@/lib/puter-ai";

export default function YouTubeThumbnailMakerClient() {
  const [prompt, setPrompt] = useState("");
  const [editPrompt, setEditPrompt] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"generate" | "edit">("generate");

  // Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // States
  const [imageObject, setImageObject] = useState<HTMLImageElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushMode, setBrushMode] = useState<"draw" | "erase">("draw");
  const [brushSize, setBrushSize] = useState(30);

  // Handle image upload from PC
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setImageObject(img);
        setMode("edit");
        clearMask();
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  // Draw main image onto Base Canvas whenever it changes
  useEffect(() => {
    const baseCanvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!baseCanvas || !maskCanvas || !imageObject) return;

    const ctx = baseCanvas.getContext("2d");
    if (!ctx) return;

    // Responsive aspect ratio limiting (thumbnail format is ~16:9, max editing res 1280)
    const maxWidth = 1280; 
    let width = imageObject.width;
    let height = imageObject.height;

    if (width > maxWidth) {
      height = (maxWidth / width) * height;
      width = maxWidth;
    }

    baseCanvas.width = width;
    baseCanvas.height = height;
    ctx.drawImage(imageObject, 0, 0, width, height);

    // Sync mask canvas size and keep it clear or reset to same size
    if (maskCanvas.width !== width || maskCanvas.height !== height) {
      maskCanvas.width = width;
      maskCanvas.height = height;
    }
  }, [imageObject]);

  // Handle Drawing Logic
  function startDrawing(e: React.MouseEvent | React.TouchEvent) {
    if (mode !== "edit" || !imageObject) return;
    setIsDrawing(true);
    drawMask(e);
  }

  function stopDrawing() {
    setIsDrawing(false);
  }

  function drawMask(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing || mode !== "edit" || !maskCanvasRef.current) return;
    const canvas = maskCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    // Coordinates mapping relative to logical styling vs CSS sizing
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = brushMode === "draw" ? "source-over" : "destination-out";
    
    ctx.beginPath();
    ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
    // Draw with translucent red for visibility
    ctx.fillStyle = brushMode === "draw" ? "rgba(239, 68, 68, 0.6)" : "rgba(0,0,0,1)";
    ctx.fill();
    ctx.closePath();
  }

  // Clear mask canvas
  function clearMask() {
    if (!maskCanvasRef.current) return;
    const ctx = maskCanvasRef.current.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height);
  }

  // Build the strict Black/White mask Puter expects from translucent red
  function createFinalMaskBase64(): string | null {
    if (!maskCanvasRef.current) return null;
    const { width, height } = maskCanvasRef.current;
    
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = width;
    exportCanvas.height = height;
    const eCtx = exportCanvas.getContext("2d");
    if (!eCtx) return null;

    // Black background (0 = preserve)
    eCtx.fillStyle = "#000000";
    eCtx.fillRect(0, 0, width, height);

    // Extract drawing info
    const maskCtx = maskCanvasRef.current.getContext("2d");
    if (!maskCtx) return null;

    const maskData = maskCtx.getImageData(0, 0, width, height);
    const exportData = eCtx.getImageData(0, 0, width, height);

    // If maskData alpha > 0, make that pixel white in export
    // White = to edit/inpaint
    for (let i = 0; i < maskData.data.length; i += 4) {
      const alpha = maskData.data[i + 3];
      if (alpha > 0) {
        exportData.data[i] = 255;     // R
        exportData.data[i + 1] = 255; // G
        exportData.data[i + 2] = 255; // B
        exportData.data[i + 3] = 255; // Alpha
      }
    }
    
    eCtx.putImageData(exportData, 0, 0);
    return exportCanvas.toDataURL("image/png");
  }

  // Action: Generate Thumbnail
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt) return;
    setError(null);
    setIsPending(true);

    try {
      // Create prompt for a YouTube thumbnail
      const p = `A YouTube thumbnail, horizontal, high quality, engaging. ${prompt}`;
      // Use 16:9 aspect ratio and 1280x720 which are typical Youtube thumbnail values
      const url = await puterGenerateImage(p, { 
        model: "nano-banana", 
        aspect_ratio: "16:9",
        width: 1280,
        height: 720
      });
      
      const img = new Image();
      img.onload = () => {
        setImageObject(img);
        setMode("edit");
        clearMask();
      };
      img.src = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setIsPending(false);
    }
  }

  // Action: Edit Region
  async function handleEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editPrompt || !canvasRef.current || !maskCanvasRef.current || !imageObject) return;
    
    setError(null);
    setIsPending(true);

    const base64Image = canvasRef.current.toDataURL("image/png");
    const base64Mask = createFinalMaskBase64();

    if (!base64Mask) {
      setError("Failed to compile image mask.");
      setIsPending(false);
      return;
    }

    try {
      const url = await puterEditImage(editPrompt, base64Image, base64Mask, { model: "nano-banana" });

      const img = new Image();
      img.onload = () => {
        setImageObject(img);
        clearMask();
      };
      img.src = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Inpainting failed. Note: if Puter's model doesn't support mask/image inputs natively, this may error.");
    } finally {
      setIsPending(false);
    }
  }

  // Download
  function downloadImage() {
    if (!canvasRef.current || !imageObject) return;
    const a = document.createElement("a");
    a.href = canvasRef.current.toDataURL("image/png");
    a.download = `youtube-thumbnail-creovate-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      {/* Settings / Actions Panel */}
      <div className="space-y-6">
        
        {/* Toggle Mode */}
        <div className="flex bg-slate-900 rounded-xl p-1 border border-slate-800">
          <button
            onClick={() => setMode("generate")}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${mode === "generate" ? "bg-red-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Create Base
          </button>
          <button
            onClick={() => setMode("edit")}
            disabled={!imageObject}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${mode === "edit" ? "bg-red-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Brush & Edit
          </button>
        </div>

        {/* Generate Mode Form */}
        {mode === "generate" ? (
          <form onSubmit={handleGenerate} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                <Youtube className="size-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Nano Banana Gen</p>
                <p className="text-xs text-slate-500">16:9 YouTube Thumbnail AI</p>
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Thumbnail Idea *</label>
              <textarea
                required
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Surprised face looking at a glowing bitcoin, cybernetic background, dramatic lighting"
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none focus:border-red-500/50 transition-colors"
              />
            </div>
            
            <div className="relative border-t border-slate-800 pt-4 flex flex-col items-center">
              <span className="text-xs font-medium text-slate-500 mb-3 uppercase tracking-widest">OR UPLOAD</span>
              <label className="w-full relative flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-950 px-5 py-6 text-sm text-slate-400 hover:bg-slate-900 transition-colors cursor-pointer group">
                <Upload className="size-4 text-slate-500 group-hover:text-red-400 transition-colors" />
                Upload starting image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute w-0 h-0 opacity-0" />
              </label>
            </div>

            <button
              type="submit"
              disabled={isPending || !prompt}
              className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50 shadow-lg shadow-red-500/20"
            >
              {isPending ? <LoaderCircle className="size-4 animate-spin text-white" /> : <Sparkles className="size-4 text-white" />}
              {isPending ? "Generating..." : "Generate Base"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleEdit} className="rounded-2xl border border-red-500/30 bg-red-950/10 p-6 flex flex-col space-y-5">
            <div>
              <p className="text-sm font-bold text-red-400">Brush & Inpaint Settings</p>
              <p className="text-xs text-slate-400 mt-1">Paint red mask on the image, then prompt your changes.</p>
            </div>

            {/* Brush Controls */}
            <div className="grid grid-cols-2 gap-3 mb-2">
              <button
                type="button"
                onClick={() => setBrushMode("draw")}
                className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium border transition-colors ${brushMode === "draw" ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700"}`}
              >
                <Paintbrush className="size-3.5" />
                Mask Brush
              </button>
              <button
                type="button"
                onClick={() => setBrushMode("erase")}
                className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium border transition-colors ${brushMode === "erase" ? "bg-slate-700 text-white border-slate-600" : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700"}`}
              >
                <Eraser className="size-3.5" />
                Eraser
              </button>
            </div>

            <div className="space-y-1.5 flex flex-col pt-2">
              <label className="text-xs font-medium text-slate-400 mb-1 flex justify-between">
                <span>Brush Size</span>
                <span>{brushSize}px</span>
              </label>
              <input
                type="range"
                min="5"
                max="100"
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className="w-full accent-red-500 mt-1"
              />
            </div>

            <div className="space-y-1.5 mt-2 border-t border-slate-800 pt-4">
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-slate-300">Change marked area to *</label>
                <button type="button" onClick={clearMask} className="text-xs text-red-400 hover:underline flex items-center gap-1">
                  <Trash2 className="size-3" /> Clear
                </button>
              </div>
              <textarea
                required
                rows={3}
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="e.g. Change the jacket to a bright yellow hoodie"
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none focus:border-red-500/50 transition-colors"
                disabled={!imageObject}
              />
            </div>

            <button
              type="submit"
              disabled={isPending || !editPrompt || !imageObject}
              className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:shadow-red-500/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? <LoaderCircle className="size-4 animate-spin text-white" /> : <WandSparkles className="size-4 text-white" />}
              {isPending ? "Editing Area..." : "Regenerate Region"}
            </button>
          </form>
        )}

        {/* Global Error message */}
        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 mt-4">
            <p className="text-xs text-red-400">{error}</p>
          </div>
        )}

      </div>

      {/* Right: Workspace / Canvas */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col min-h-[500px] overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-white">Interactive Editor</p>
          {imageObject && !isPending && (
            <button
              onClick={downloadImage}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700"
            >
              <Download className="size-3 text-red-400" />
              Export
            </button>
          )}
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center relative w-full h-full border border-slate-800/50 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-slate-950 rounded-xl overflow-hidden p-4 select-none">
          {imageObject ? (
            <div 
              ref={containerRef}
              className={`relative cursor-crosshair overflow-hidden rounded shadow-xl max-w-full ${isPending ? 'opacity-50 pointer-events-none' : ''}`}
              onMouseDown={startDrawing}
              onMouseMove={drawMask}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
            >
              <canvas 
                ref={canvasRef} 
                className="block max-w-full h-auto pointer-events-none" 
              />
              <canvas 
                ref={maskCanvasRef} 
                className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-80" 
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-slate-500 space-y-3 pointer-events-none">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
                <Youtube className="size-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Workspace is empty</p>
                <p className="text-xs text-slate-600 mt-1 max-w-xs">
                  Generate a thumbnail or upload an image to start editing.
                </p>
              </div>
            </div>
          )}

          {isPending && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 z-10">
              <div className="flex flex-col items-center gap-2 bg-slate-900 px-5 py-4 rounded-xl border border-red-500/20 shadow-2xl">
                <LoaderCircle className="size-6 animate-spin text-red-500" />
                <span className="text-xs font-medium text-red-400">AI is magic-painting...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
