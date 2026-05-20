'use client';

import { useState, useCallback } from 'react';
import DropZone from '@/components/ui/DropZone';
import FileItem from '@/components/ui/FileItem';
import { resizeImage } from '@/lib/image/resize';
import { formatFileSize, downloadBlob } from '@/lib/utils';
import { Settings, Download, Zap, Link as LinkIcon, Unlink } from 'lucide-react';

interface ProcessedFile {
  file: File;
  status: 'pending' | 'processing' | 'done' | 'error';
  resultBlob?: Blob;
  originalSize: number;
  resultSize?: number;
}

export default function ResizePage() {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [keepRatio, setKeepRatio] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFiles = useCallback((newFiles: File[]) => {
    setFiles(prev => [...prev, ...newFiles.map(f => ({
      file: f,
      status: 'pending' as const,
      originalSize: f.size,
    }))]);
  }, []);

  const processFiles = async () => {
    setIsProcessing(true);
    for (let i = 0; i < files.length; i++) {
      if (files[i].status === 'done') continue;
      setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'processing' as const } : f));
      try {
        const result = await resizeImage(files[i].file, { width, height, maintainAspectRatio: keepRatio });
        setFiles(prev => prev.map((f, idx) => idx === i ? {
          ...f, status: 'done' as const, resultBlob: result.blob, resultSize: result.newSize,
        } : f));
      } catch {
        setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'error' as const } : f));
      }
    }
    setIsProcessing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Image Resizer</h1>
        <p className="mt-3 text-gray-600 text-lg">Resize images to any dimension. Perfect for social media, web, and print.</p>
      </div>

      <DropZone onFiles={handleFiles} />

      {files.length > 0 && (
        <div className="mt-8 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Resize Settings</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Width (px)</label>
                <input type="number" value={width} onChange={e => { setWidth(+e.target.value); if (keepRatio) setHeight(Math.round(+e.target.value * 0.75)); }} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div className="flex justify-center">
                <button onClick={() => setKeepRatio(!keepRatio)} className={`p-2 rounded-lg ${keepRatio ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`} title={keepRatio ? 'Linked' : 'Unlinked'}>
                  {keepRatio ? <LinkIcon className="w-5 h-5" /> : <Unlink className="w-5 h-5" />}
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (px)</label>
                <input type="number" value={height} onChange={e => { setHeight(+e.target.value); if (keepRatio) setWidth(Math.round(+e.target.value * 1.33)); }} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: 'Instagram Post', w: 1080, h: 1080 },
                { label: 'Facebook Cover', w: 820, h: 312 },
                { label: 'Twitter Header', w: 1500, h: 500 },
                { label: 'YouTube Thumbnail', w: 1280, h: 720 },
                { label: 'HD 1920×1080', w: 1920, h: 1080 },
              ].map(preset => (
                <button key={preset.label} onClick={() => { setWidth(preset.w); setHeight(preset.h); setKeepRatio(false); }} className="text-xs bg-gray-100 hover:bg-blue-100 hover:text-blue-700 px-3 py-1.5 rounded-full transition-colors">
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {files.map((f, i) => (
              <FileItem key={i} name={f.file.name} originalSize={f.originalSize} resultSize={f.resultSize} status={f.status} resultBlob={f.resultBlob}
                onRemove={() => setFiles(prev => prev.filter((_, idx) => idx !== i))} />
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={processFiles} disabled={isProcessing} className="btn-primary flex items-center gap-2">
              <Zap className="w-4 h-4" /> {isProcessing ? 'Processing...' : 'Resize All'}
            </button>
          </div>
        </div>
      )}

      <div className="mt-16 prose prose-gray max-w-none">
        <h2>How to Resize Images</h2>
        <ol>
          <li><strong>Upload images</strong> — drag and drop or click to select files.</li>
          <li><strong>Set dimensions</strong> — enter width and height, or use presets for social media.</li>
          <li><strong>Download</strong> — get your resized images instantly.</li>
        </ol>
      </div>
    </div>
  );
}
