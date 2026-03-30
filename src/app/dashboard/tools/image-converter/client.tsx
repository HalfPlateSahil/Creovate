"use client";

import { useState, useRef, useEffect } from "react";
import { Download, Image as ImageIcon, LoaderCircle, Upload, Trash2, FileUp } from "lucide-react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

type OutputFormat = "jpeg" | "png" | "webp" | "gif" | "bmp" | "tiff" | "ico";

type ConvertedImage = {
  originalName: string;
  url: string;
  format: string;
};

export default function ImageConverterClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<OutputFormat>("webp");
  
  const [isReady, setIsReady] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<ConvertedImage[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ffmpegRef = useRef<FFmpeg | null>(null);

  useEffect(() => {
    const loadFFmpeg = async () => {
      try {
        const ffmpeg = new FFmpeg();
        ffmpegRef.current = ffmpeg;
        
        ffmpeg.on("progress", ({ progress: p }) => {
          setProgress(Math.round(p * 100));
        });

        const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";
        await ffmpeg.load({
          coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
          wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
        });
        
        setIsReady(true);
      } catch (err) {
        console.error("Error loading FFmpeg:", err);
      }
    };

    loadFFmpeg();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    setFiles(prev => [...prev, ...selected]);
    setResults([]); // Reset on new upload
    setProgress(0);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setResults([]);
  };

  const clearSelection = () => {
    setFiles([]);
    setResults([]);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const convertImages = async () => {
    if (files.length === 0 || !ffmpegRef.current || !isReady) return;
    setIsConverting(true);
    setResults([]);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    const newResults: ConvertedImage[] = [];
    
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const inputName = `input_${i}.${file.name.split('.').pop() || 'png'}`;
        const outputName = `output_${i}.${format}`;

        // Provide an overall progress calculation mapping
        const progressBase = (i / files.length) * 100;
        const progressChunk = 100 / files.length;

        const onProgress = ({ progress: p }: { progress: number }) => {
          setProgress(Math.round(progressBase + (p * progressChunk)));
        };

        ffmpeg.on("progress", onProgress);

        // Write file and process
        await ffmpeg.writeFile(inputName, await fetchFile(file));
        
        // Simple copy and explicit format conversion
        const args = ["-i", inputName];
        
        if (format === 'jpeg') {
          args.push("-q:v", "2"); // high quality
        } else if (format === 'webp') {
          args.push("-quality", "90");
        } else if (format === 'ico') {
          // Scale to max 256 for ico format
          args.push("-vf", "scale=-1:256");
        }
        
        args.push(outputName);
        await ffmpeg.exec(args);

        const data = await ffmpeg.readFile(outputName);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const blob = new Blob([data as any], { type: `image/${format}` });
        const url = URL.createObjectURL(blob);
        
        newResults.push({
          originalName: file.name,
          url,
          format
        });

        // Cleanup virtual filesystem
        await ffmpeg.deleteFile(inputName);
        await ffmpeg.deleteFile(outputName);
        ffmpeg.off("progress", onProgress);
      }
      
      setResults(newResults);
    } catch (error) {
      console.error("Conversion failed:", error);
      alert("Conversion failed. Some formats like HEIC might not be fully supported by WebAssembly yet.");
    } finally {
      setIsConverting(false);
      setProgress(100);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_480px]">
      {/* Left Column: Input */}
      <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Upload & Configure</p>
          {!isReady && (
            <div className="flex items-center gap-2 text-xs text-orange-400">
              <LoaderCircle className="size-3 animate-spin" />
              Loading Engine...
            </div>
          )}
          {files.length > 0 && isReady && (
            <button
              onClick={clearSelection}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Upload Area */}
        {files.length === 0 ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 min-h-[250px] flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 px-6 py-12 text-center cursor-pointer hover:border-orange-500/50 hover:bg-slate-900 transition-colors"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-slate-800 text-slate-400">
              <Upload className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Click to upload images</p>
              <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP, GIF, BMP, TIFF, AVIF, HEIC</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 p-4 text-center cursor-pointer hover:border-orange-500/50 hover:bg-slate-900 transition-colors"
            >
              <Upload className="size-4 text-slate-500" />
              <span className="text-xs font-semibold text-slate-300">Add more images</span>
            </div>

            <p className="text-xs font-medium text-slate-400 mt-2">{files.length} file(s) ready</p>
            <div className="max-h-[200px] overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {files.map((file, idx) => (
                <div key={`${file.name}-${idx}`} className="flex items-center justify-between p-3 rounded-lg border border-slate-800 bg-slate-950/50 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <FileUp className="size-4 text-orange-400 shrink-0" />
                    <div className="truncate">
                      <p className="text-sm font-medium text-slate-200 truncate">{file.name}</p>
                      <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFile(idx)}
                    className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors shrink-0"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hidden input */}
        <input 
          type="file" 
          accept="image/*,.heic,.heif,.avif,.tiff,.bmp" 
          multiple
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />

        {/* Divider */}
        <div className="border-t border-slate-800 my-2" />

        {/* Configuration */}
        <div className="space-y-4">
          <div className="space-y-1.5 flex-1 flex flex-col justify-end">
            <label className="text-xs font-medium text-slate-300">Convert Everything To</label>
            <div className="relative">
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-orange-400/50 transition-colors cursor-pointer"
              >
                <option value="webp">WEBP (Modern, Best compression)</option>
                <option value="jpeg">JPEG (Widely supported)</option>
                <option value="png">PNG (Lossless, transparent)</option>
                <option value="gif">GIF (Animated or static)</option>
                <option value="bmp">BMP (Uncompressed bitmap)</option>
                <option value="tiff">TIFF (High quality print)</option>
                <option value="ico">ICO (Favicon icon)</option>
              </select>
              <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Action */}
        <button
          type="button"
          disabled={files.length === 0 || isConverting || !isReady}
          onClick={convertImages}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 relative overflow-hidden"
        >
          {isConverting ? (
            <>
              <div 
                className="absolute inset-y-0 left-0 bg-orange-500 transition-all duration-300 opacity-50" 
                style={{ width: `${progress}%` }} 
              />
              <LoaderCircle className="size-4 animate-spin relative z-10" />
              <span className="relative z-10 font-mono tracking-wider">{progress}%</span>
            </>
          ) : (
            <>
              <ImageIcon className="size-4" />
              Convert {files.length > 1 ? `All ${files.length} Images` : "Image"}
            </>
          )}
        </button>
      </div>

      {/* Right Column: Output */}
      <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <p className="text-sm font-semibold text-white">Output</p>
          {results.length > 0 && (
            <p className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
              Success
            </p>
          )}
        </div>

        <div className="flex-1 p-6 flex flex-col min-h-[400px]">
          {isConverting && (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-500 w-full">
              <LoaderCircle className="size-8 animate-spin text-orange-400/50" />
              <div className="text-center w-full max-w-xs">
                <p className="text-sm text-white font-medium mb-1">Converting Images...</p>
                <p className="text-xs text-slate-500 mb-3">Please keep this tab open.</p>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-400 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {!isConverting && results.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
                <ImageIcon className="size-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Ready to convert</p>
                <p className="text-xs text-slate-600 mt-1">Your images never leave your browser.</p>
              </div>
            </div>
          )}

          {!isConverting && results.length > 0 && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {results.map((result, idx) => {
                  const outName = `converted-${result.originalName.split('.')[0]}.${result.format}`;
                  return (
                    <div key={idx} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-3">
                      <div className="mb-3 h-32 w-full rounded-lg bg-black overflow-hidden flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={result.url} className="max-h-full max-w-full object-contain" alt="converted" />
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mb-3">{outName}</p>
                      
                      <a
                        href={result.url}
                        download={outName}
                        className="w-full inline-flex justify-center items-center gap-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 px-3 py-2 text-xs font-semibold text-orange-400 transition hover:bg-orange-500/20"
                      >
                        <Download className="size-3" />
                        Download
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
