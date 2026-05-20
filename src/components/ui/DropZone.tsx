'use client';

import { useCallback, useState } from 'react';
import { Upload, FileImage } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropZoneProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // bytes
  className?: string;
}

export default function DropZone({ onFiles, accept = 'image/*', multiple = true, maxSize = 50 * 1024 * 1024, className }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const validFiles = Array.from(files).filter(f => {
      if (maxSize && f.size > maxSize) {
        setError(`File "${f.name}" exceeds ${Math.round(maxSize / 1024 / 1024)}MB limit`);
        return false;
      }
      return true;
    });
    if (validFiles.length > 0) {
      setError(null);
      onFiles(validFiles);
    }
  }, [onFiles, maxSize]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  return (
    <div
      className={cn('dropzone', isDragging && 'dropzone-active', className)}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = accept;
        input.multiple = multiple;
        input.onchange = (e) => handleFiles((e.target as HTMLInputElement).files);
        input.click();
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
          {isDragging ? <FileImage className="w-8 h-8 text-blue-600" /> : <Upload className="w-8 h-8 text-blue-600" />}
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-700">
            {isDragging ? 'Drop your images here' : 'Drop images here or click to upload'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Supports JPG, PNG, WebP, GIF, BMP, TIFF, SVG {multiple ? '' : '(single file)'}
          </p>
        </div>
      </div>
      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
    </div>
  );
}
