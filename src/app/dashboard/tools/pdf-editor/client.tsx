"use client";

import { useState, useRef } from "react";
import { Download, FileBox, FileUp, LoaderCircle, Plus, Trash2 } from "lucide-react";
import { PDFDocument } from "pdf-lib";

export default function PdfEditorClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const validPdfs = selected.filter(f => f.type === "application/pdf");
    if (validPdfs.length !== selected.length) {
      alert("Some files were discarded. Please upload only PDF files.");
    }

    setFiles(prev => [...prev, ...validPdfs]);
    setResultUrl(null); // Reset on new upload
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setResultUrl(null);
  };

  const clearAll = () => {
    setFiles([]);
    setResultUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      alert("Please upload at least 2 PDF files to merge.");
      return;
    }
    
    setIsProcessing(true);
    setResultUrl(null);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const blob = new Blob([mergedPdfBytes as any], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setResultUrl(url);

    } catch (error) {
      console.error("PDF merge failed:", error);
      alert("Failed to merge PDFs. One of the files might be corrupted or password-protected.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_480px]">
      {/* Left Column: Input */}
      <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Select PDFs to Merge</p>
          {files.length > 0 && (
            <button
              onClick={clearAll}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Upload Button */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 px-6 py-10 text-center cursor-pointer hover:border-orange-500/50 hover:bg-slate-900 transition-colors"
        >
          <div className="flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-400">
            <Plus className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Add PDF Files</p>
            <p className="text-xs text-slate-500 mt-1">Select multiple files at once</p>
          </div>
        </div>
        
        <input 
          type="file" 
          accept="application/pdf" 
          multiple
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFilesChange}
        />

        {/* File List */}
        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-400 mb-3">{files.length} file(s) ready</p>
            <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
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

        <div className="border-t border-slate-800" />

        {/* Action */}
        <button
          type="button"
          disabled={files.length < 2 || isProcessing}
          onClick={mergePdfs}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isProcessing ? <LoaderCircle className="size-4 animate-spin" /> : <FileBox className="size-4" />}
          {isProcessing ? "Merging PDFs..." : "Merge PDFs"}
        </button>
        {files.length === 1 && (
          <p className="text-xs text-amber-500/80 text-center mt-2">Add at least one more file to merge.</p>
        )}
      </div>

      {/* Right Column: Output */}
      <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <p className="text-sm font-semibold text-white">Output</p>
          {resultUrl && (
            <a
              href={resultUrl}
              download="merged-document.pdf"
              className="flex items-center gap-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 text-xs text-orange-400 transition hover:bg-orange-500/20"
            >
              <Download className="size-3" />
              Download PDF
            </a>
          )}
        </div>

        <div className="flex-1 p-6 flex flex-col items-center justify-center min-h-[400px]">
          {isProcessing && (
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <LoaderCircle className="size-8 animate-spin text-orange-400/50" />
              <p className="text-sm">Merging your PDFs...</p>
            </div>
          )}

          {!isProcessing && !resultUrl && (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800">
                <FileBox className="size-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Ready to merge</p>
                <p className="text-xs text-slate-600 mt-1">Upload files and click merge to see the result.</p>
              </div>
            </div>
          )}

          {!isProcessing && resultUrl && (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4">
              <div className="flex size-20 items-center justify-center rounded-full bg-emerald-400/10 border border-emerald-400/20">
                <FileBox className="size-8 text-emerald-400" />
              </div>
              <div className="text-center">
                <p className="text-sm text-white font-medium">Merge Successful!</p>
                <p className="text-xs text-slate-500 mt-1">Your new PDF is ready to download.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
