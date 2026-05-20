'use client';

import { useState, useCallback } from 'react';
import DropZone from '@/components/ui/DropZone';
import FileItem from '@/components/ui/FileItem';
import { compressImage, CompressOptions } from '@/lib/image/compress';
import { formatFileSize, downloadBlob } from '@/lib/utils';
import { Settings, Download, Zap } from 'lucide-react';

interface ProcessedFile {
  file: File;
  status: 'pending' | 'processing' | 'done' | 'error';
  resultBlob?: Blob;
  originalSize: number;
  resultSize?: number;
  compressionRatio?: number;
}

export default function CompressPage() {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [quality, setQuality] = useState(80);
  const [outputFormat, setOutputFormat] = useState<'jpeg' | 'png' | 'webp'>('jpeg');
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
    const options: CompressOptions = { quality, format: outputFormat };

    for (let i = 0; i < files.length; i++) {
      if (files[i].status === 'done') continue;

      setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'processing' } : f));

      try {
        const result = await compressImage(files[i].file, options);
        setFiles(prev => prev.map((f, idx) => idx === i ? {
          ...f,
          status: 'done',
          resultBlob: result.blob,
          resultSize: result.compressedSize,
          compressionRatio: result.compressionRatio,
        } : f));
      } catch {
        setFiles(prev => prev.map((f, idx) => idx === i ? { ...f, status: 'error' } : f));
      }
    }
    setIsProcessing(false);
  };

  const downloadAll = () => {
    files.forEach(f => {
      if (f.resultBlob) {
        const ext = outputFormat === 'jpeg' ? 'jpg' : outputFormat;
        const baseName = f.file.name.replace(/\.[^.]+$/, '');
        downloadBlob(f.resultBlob, `${baseName}_compressed.${ext}`);
      }
    });
  };

  const totalOriginal = files.reduce((s, f) => s + f.originalSize, 0);
  const totalResult = files.reduce((s, f) => s + (f.resultSize || 0), 0);
  const totalSaved = totalOriginal - totalResult;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Image Compressor</h1>
        <p className="mt-3 text-gray-600 text-lg">Reduce image file size without losing quality. 100% free, works in your browser.</p>
      </div>

      <DropZone onFiles={handleFiles} />

      {files.length > 0 && (
        <div className="mt-8 space-y-6">
          {/* Settings */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Compression Settings</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quality: {quality}%
                </label>
                <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(+e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Smaller file</span>
                  <span>Better quality</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Output Format</label>
                <div className="flex gap-2">
                  {(['jpeg', 'png', 'webp'] as const).map(fmt => (
                    <button key={fmt} onClick={() => setOutputFormat(fmt)} className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${outputFormat === fmt ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                      {fmt.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* File List */}
          <div className="space-y-3">
            {files.map((f, i) => (
              <FileItem
                key={i}
                name={f.file.name}
                originalSize={f.originalSize}
                resultSize={f.resultSize}
                status={f.status}
                resultBlob={f.resultBlob}
                compressionRatio={f.compressionRatio}
                onRemove={() => setFiles(prev => prev.filter((_, idx) => idx !== i))}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <button onClick={processFiles} disabled={isProcessing} className="btn-primary flex items-center gap-2">
              <Zap className="w-4 h-4" />
              {isProcessing ? 'Processing...' : 'Compress All'}
            </button>
            {files.some(f => f.status === 'done') && (
              <button onClick={downloadAll} className="btn-secondary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download All
              </button>
            )}
          </div>

          {/* Stats */}
          {totalResult > 0 && (
            <div className="bg-green-50 rounded-xl p-4 flex items-center gap-4">
              <div className="text-2xl">💾</div>
              <div>
                <p className="font-semibold text-green-800">Saved {formatFileSize(totalSaved)} ({Math.round(totalSaved / totalOriginal * 100)}%)</p>
                <p className="text-sm text-green-600">{formatFileSize(totalOriginal)} → {formatFileSize(totalResult)}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SEO Content */}
      <div className="mt-16 prose prose-gray max-w-none">
        <h2>How to Compress Images Online</h2>
        <ol>
          <li><strong>Upload your images</strong> — drag and drop or click to browse.</li>
          <li><strong>Adjust quality</strong> — use the slider to balance file size vs quality.</li>
          <li><strong>Download</strong> — get your compressed images instantly.</li>
        </ol>
        <h3>Why Compress Images?</h3>
        <p>Compressed images load faster on websites, use less storage space, and are easier to share via email or messaging apps. Our tool reduces file size by up to 80% while maintaining visual quality.</p>
        <h3>Supported Formats</h3>
        <p>We support JPG, PNG, WebP, GIF, BMP, and TIFF input formats. Output can be JPG, PNG, or WebP.</p>
      </div>
    </div>
  );
}
