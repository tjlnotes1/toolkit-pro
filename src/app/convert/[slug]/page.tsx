'use client';

import { useState, useCallback, use } from 'react';
import DropZone from '@/components/ui/DropZone';
import FileItem from '@/components/ui/FileItem';
import { convertImage } from '@/lib/image/convert';
import { downloadBlob } from '@/lib/utils';
import { Zap, ArrowRight } from 'lucide-react';
import { formatConversions } from '@/lib/seo/convert-pages';

interface ProcessedFile {
  file: File;
  status: 'pending' | 'processing' | 'done' | 'error';
  resultBlob?: Blob;
  originalSize: number;
  resultSize?: number;
}

export default function ConvertPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const conversion = formatConversions.find(c => `${c.from}-to-${c.to}` === slug);

  if (!conversion) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Conversion Not Found</h1>
        <p className="mt-3 text-gray-600">This conversion is not supported yet.</p>
      </div>
    );
  }

  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [quality, setQuality] = useState(90);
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
        const result = await convertImage(files[i].file, {
          format: conversion.to as 'jpeg' | 'png' | 'webp' | 'avif',
          quality,
        });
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
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold">{conversion.fromLabel}</span>
          <ArrowRight className="w-4 h-4" />
          <span className="bg-green-600 text-white px-2 py-0.5 rounded text-xs font-bold">{conversion.toLabel}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Convert {conversion.label}</h1>
        <p className="mt-3 text-gray-600 text-lg">{conversion.description}</p>
      </div>

      <DropZone onFiles={handleFiles} accept={`image/${conversion.from},.${conversion.from}`} />

      {files.length > 0 && (
        <div className="mt-8 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Output Settings</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quality: {quality}%</label>
              <input type="range" min={10} max={100} value={quality} onChange={e => setQuality(+e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg accent-blue-600" />
            </div>
          </div>

          <div className="space-y-3">
            {files.map((f, i) => (
              <FileItem key={i} name={f.file.name} originalSize={f.originalSize} resultSize={f.resultSize} status={f.status} resultBlob={f.resultBlob}
                onRemove={() => setFiles(prev => prev.filter((_, idx) => idx !== i))} />
            ))}
          </div>

          <button onClick={processFiles} disabled={isProcessing} className="btn-primary flex items-center gap-2">
            <Zap className="w-4 h-4" /> {isProcessing ? 'Converting...' : `Convert to ${conversion.toLabel}`}
          </button>
        </div>
      )}

      {/* SEO Content */}
      <div className="mt-16 prose prose-gray max-w-none">
        <h2>How to Convert {conversion.label}</h2>
        <ol>
          <li><strong>Upload</strong> your {conversion.fromLabel} image(s).</li>
          <li><strong>Adjust</strong> the quality setting if needed.</li>
          <li><strong>Download</strong> your converted {conversion.toLabel} file(s).</li>
        </ol>
        <h3>About {conversion.fromLabel} and {conversion.toLabel} Formats</h3>
        <p>{conversion.description}</p>
        <h3>Frequently Asked Questions</h3>
        <h4>Is this {conversion.label} converter free?</h4>
        <p>Yes, ToolKit Pro is 100% free to use. No signup required.</p>
        <h4>Are my images uploaded to a server?</h4>
        <p>No, all processing happens in your browser. Your images never leave your device.</p>
        <h4>What is the maximum file size?</h4>
        <p>The free tier supports files up to 5MB. Pro users can convert files up to 25MB.</p>
      </div>
    </div>
  );
}
