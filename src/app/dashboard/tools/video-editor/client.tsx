"use client";

import { useState, useRef, useEffect } from "react";
import { Download, Film, LoaderCircle, Scissors, Upload, X } from "lucide-react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

type OutputFormat = "mp4" | "webm" | "gif";

export default function VideoEditorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [format, setFormat] = useState<OutputFormat>("mp4");
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  
  const [isReady, setIsReady] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ffmpegRef = useRef<FFmpeg | null>(null);

  useEffect(() => {
    // Initialize FFmpeg on component mount
    const loadFFmpeg = async () => {
      try {
        const ffmpeg = new FFmpeg();
        ffmpegRef.current = ffmpeg;
        
        ffmpeg.on("progress", ({ progress: p }) => {
          setProgress(Math.round(p * 100));
        });

        // Use standard single-threaded core for maximum compatibility without custom server headers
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
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("video/")) {
      alert("Please select a valid video file.");
      return;
    }

    setFile(selected);
    const url = URL.createObjectURL(selected);
    setPreviewUrl(url);
    setResultUrl(null);
    setProgress(0);
  };

  const handleVideoLoaded = () => {
    if (videoRef.current) {
      const vidDuration = videoRef.current.duration;
      setDuration(vidDuration);
      setStartTime(0);
      setEndTime(vidDuration);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreviewUrl(null);
    setResultUrl(null);
    setDuration(0);
    setStartTime(0);
    setEndTime(0);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const processVideo = async () => {
    if (!file || !ffmpegRef.current || !isReady) return;
    setIsProcessing(true);
    setProgress(0);
    setResultUrl(null);

    const ffmpeg = ffmpegRef.current;
    
    try {
      const inputName = `input.${file.name.split('.').pop() || 'mp4'}`;
      const outputName = `output.${format}`;

      // Write file to FFmpeg WASM FS
      await ffmpeg.writeFile(inputName, await fetchFile(file));

      // Construct FFmpeg command based on start and end time
      // Format: ffmpeg -ss [start] -to [end] -i [input] [output]
      // Add -c copy if strictly mp4 without re-encoding, but we might change format so safe rule:
      const args = [];
      args.push("-ss", startTime.toFixed(2));
      args.push("-to", endTime.toFixed(2));
      args.push("-i", inputName);

      // Add format specific arguments if needed
      if (format === "gif") {
        args.push("-vf", "fps=10,scale=500:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse"); // High quality GIF
      } else {
        // Safe standard encoding
        args.push("-c:v", "libx264"); // H.264
        args.push("-preset", "ultrafast");
      }

      args.push(outputName);

      await ffmpeg.exec(args);

      const data = await ffmpeg.readFile(outputName);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const url = URL.createObjectURL(new Blob([data as any], { type: `video/${format === 'gif' ? 'gif' : format}` }));
      setResultUrl(url);
    } catch (error) {
      console.error("Video processing failed:", error);
      alert("Failed to process video. Please try again with a different format or smaller file.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_480px]">
      {/* Left Column: Input */}
      <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 flex flex-col">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Upload & Editor</p>
          {!isReady && (
            <div className="flex items-center gap-2 text-xs text-orange-400">
              <LoaderCircle className="size-3 animate-spin" />
              Initializing Editor Engine...
            </div>
          )}
        </div>

        {/* Upload Area */}
        {!file ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 min-h-[300px] flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 px-6 py-12 text-center cursor-pointer hover:border-orange-500/50 hover:bg-slate-900 transition-colors"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-slate-800 text-slate-400">
              <Upload className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Click to upload video</p>
              <p className="text-xs text-slate-500 mt-1">MP4, WEBM, MOV up to 100MB</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Video Player & HUD */}
            <div className="relative rounded-xl border border-slate-800 bg-black overflow-hidden aspect-video">
              <button
                onClick={clearSelection}
                className="absolute right-3 top-3 rounded-lg bg-black/60 p-2 text-white hover:bg-black/80 transition-colors z-10 backdrop-blur-sm shadow-xl"
              >
                <X className="size-4" />
              </button>
              
              <video 
                ref={videoRef}
                src={previewUrl!} 
                controls 
                onLoadedMetadata={handleVideoLoaded}
                className="w-full h-full object-contain"
              />
              
              {/* Overlay stats */}
              <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-xs font-mono text-white pointer-events-none">
                {formatTime(startTime)} - {formatTime(endTime)}
              </div>
            </div>

            {/* Timeline Editor */}
            <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-300 flex items-center gap-2">
                  <Scissors className="size-3.5 text-orange-400" />
                  Timeline Trimmer
                </p>
                <div className="text-xs text-slate-500 font-mono flex items-center gap-1.5">
                  <span className="bg-slate-900 px-2 py-1 rounded text-white">{formatTime(startTime)}</span>
                  to
                  <span className="bg-slate-900 px-2 py-1 rounded text-white">{formatTime(endTime)}</span>
                </div>
              </div>

              {/* Simple unified visual track */}
              {duration > 0 && (
                <div className="space-y-5 px-1 py-2">
                  <div className="relative h-12 bg-slate-800 rounded-lg border border-slate-700 w-full mb-6">
                    {/* Visual selection indication */}
                    <div 
                      className="absolute inset-y-0 bg-orange-500/20 border-y border-orange-500"
                      style={{ 
                        left: `${(startTime / duration) * 100}%`,
                        right: `${100 - (endTime / duration) * 100}%` 
                      }}
                    />

                    {/* Start Handle */}
                    <input 
                      type="range"
                      min="0"
                      max={duration}
                      step="0.1"
                      value={startTime}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (val <= endTime - 0.5) setStartTime(val); // Minimum 0.5s duration
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-14 [&::-webkit-slider-thumb]:bg-orange-400 [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:cursor-ew-resize [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-14 [&::-moz-range-thumb]:bg-orange-400 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-sm [&::-moz-range-thumb]:cursor-ew-resize"
                      style={{ zIndex: 10 }}
                    />
                    
                    {/* End Handle */}
                    <input 
                      type="range"
                      min="0"
                      max={duration}
                      step="0.1"
                      value={endTime}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (val >= startTime + 0.5) setEndTime(val);
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-14 [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:cursor-ew-resize [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-14 [&::-moz-range-thumb]:bg-orange-500 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-sm [&::-moz-range-thumb]:cursor-ew-resize"
                      style={{ zIndex: 11 }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-1.5 flex-1 flex flex-col justify-end mt-2">
              <label className="text-xs font-medium text-slate-300">Export Format</label>
              <div className="relative">
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as OutputFormat)}
                  className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-orange-400/50 transition-colors cursor-pointer"
                >
                  <option value="mp4">MP4 Video (H.264)</option>
                  <option value="webm">WEBM Video</option>
                  <option value="gif">Animated GIF</option>
                </select>
                <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* Hidden input */}
        <input 
          type="file" 
          accept="video/mp4,video/webm,video/quicktime" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />

        {/* Divider */}
        <div className="border-t border-slate-800" />

        {/* Action */}
        <button
          type="button"
          disabled={!file || !isReady || isProcessing}
          onClick={processVideo}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300 relative overflow-hidden disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
        >
          {isProcessing ? (
            <>
              {/* Progress bar background fill */}
              <div 
                className="absolute inset-y-0 left-0 bg-orange-500 transition-all duration-300 opacity-50" 
                style={{ width: `${progress}%` }} 
              />
              <LoaderCircle className="size-4 animate-spin relative z-10" />
              <span className="relative z-10 font-mono tracking-wider">{progress}%</span>
            </>
          ) : (
            <>
              <Film className="size-4" />
              Export Video
            </>
          )}
        </button>
      </div>

      {/* Right Column: Output */}
      <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <p className="text-sm font-semibold text-white">Output</p>
          {resultUrl && (
            <a
              href={resultUrl}
              download={`exported-video.${format}`}
              className="flex items-center gap-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 text-xs text-orange-400 transition hover:bg-orange-500/20"
            >
              <Download className="size-3" />
              Download {format.toUpperCase()}
            </a>
          )}
        </div>

        <div className="flex-1 p-6 flex flex-col items-center justify-center min-h-[400px]">
          {isProcessing && (
            <div className="flex flex-col items-center gap-4 text-slate-500 w-full max-w-xs">
              <LoaderCircle className="size-8 animate-spin text-orange-400/50" />
              <div className="text-center w-full">
                <p className="text-sm text-white font-medium mb-1">Rendering Video...</p>
                <p className="text-xs text-slate-500 mb-3">Please keep this tab open.</p>
                
                {/* Visual Progress Bar Component */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-400 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {!isProcessing && !resultUrl && (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
                <Film className="size-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Ready to render</p>
                <p className="text-xs text-slate-600 mt-1">Exported video will appear here.</p>
              </div>
            </div>
          )}

          {!isProcessing && resultUrl && (
            <div className="w-full h-full flex flex-col items-center gap-4">
              <div className="flex-1 w-full bg-black rounded-lg p-2 overflow-hidden flex items-center justify-center aspect-video border border-slate-800">
                {format === 'gif' ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={resultUrl} alt="Exported GIF" className="max-w-full max-h-full object-contain" />
                ) : (
                  <video src={resultUrl} controls autoPlay muted className="max-w-full max-h-full object-contain" />
                )}
              </div>
              <p className="text-xs shrink-0 text-emerald-400 font-medium bg-emerald-400/10 px-3 py-1.5 rounded-lg border border-emerald-400/20">
                Export successful! Click Download to save.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
