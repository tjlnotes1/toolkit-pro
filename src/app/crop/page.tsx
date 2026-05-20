'use client';

import { useState, useCallback, useRef } from 'react';
import DropZone from '@/components/ui/DropZone';
import FileItem from '@/components/ui/FileItem';
import { cropImage } from '@/lib/image/crop';
import { Zap } from 'lucide-react';

interface ProcessedFile {
  file: File;
  status: 'pending' | 'processing' | 'done' | 'error';
  resultBlob?: Blob;
  originalSize: number;
  resultSize?: number;
}

export default function CropPage() {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [cropWidth, setCropWidth] = useState(800);
  const [cropHeight, setCropHeight] = useState(600);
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
        const bitmap = await createImageBitmap(files[i].file);
        const x = Math.max(0, Math.round((bitmap.width - cropWidth) / 2));
        const y = Math.max(0, Math.round((bitmap.height - cropHeight) / 2));
        const w = Math.min(cropWidth, bitmap.width);
        const h = Math.min(cropHeight, bitmap.height);
        const result = await cropImage(files[i].file, { x, y, width: w, height: h });
        setFiles(prev => prev.map((f, idx) => idx === i ? {
          ...f, status: 'done' as const, resultBlob: result.blob, resultSize: result.croppedSize,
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
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Image Cropper</h1>
        <p className="mt-3 text-gray-600 text-lg">Crop images to the perfect size. Center-crop with custom dimensions.</p>
      </div>

      <DropZone onFiles={handleFiles} />

      {files.length > 0 && (
        <div className="mt-8 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Crop Dimensions</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Width (px)</label>
                <input type="number" value={cropWidth} onChange={e => setCropWidth(+e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (px)</label>
                <input type="number" value={cropHeight} onChange={e => setCropHeight(+e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: 'Square', w: 1000, h: 1000 },
                { label: '16:9', w: 1600, h: 900 },
                { label: '4:3', w: 1200, h: 900 },
                { label: 'Passport', w: 600, h: 600 },
              ].map(p => (
                <button key={p.label} onClick={() => { setCropWidth(p.w); setCropHeight(p.h); }} className="text-xs bg-gray-100 hover:bg-blue-100 hover:text-blue-700 px-3 py-1.5 rounded-full transition-colors">
                  {p.label}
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

          <button onClick={processFiles} disabled={isProcessing} className="btn-primary flex items-center gap-2">
            <Zap className="w-4 h-4" /> {isProcessing ? 'Processing...' : 'Crop All'}
          </button>
        </div>
      )}

      <div className="mt-16 prose prose-gray max-w-none">
        <h2>How to Crop Images Online</h2>
        <p>Upload your images, set the crop dimensions, and download the results. The crop is applied from the center of the image.</p>
      </div>
    </div>
  );
}
