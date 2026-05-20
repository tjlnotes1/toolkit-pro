'use client';

import { formatFileSize, downloadBlob } from '@/lib/utils';
import { Download, X, CheckCircle, Loader2 } from 'lucide-react';

interface FileItemProps {
  name: string;
  originalSize: number;
  resultSize?: number;
  status: 'pending' | 'processing' | 'done' | 'error';
  resultBlob?: Blob;
  onRemove?: () => void;
  compressionRatio?: number;
}

export default function FileItem({ name, originalSize, resultSize, status, resultBlob, onRemove, compressionRatio }: FileItemProps) {
  const handleDownload = () => {
    if (resultBlob) {
      const ext = name.split('.').pop();
      const baseName = name.replace(/\.[^.]+$/, '');
      downloadBlob(resultBlob, `${baseName}_processed.${ext}`);
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{name}</p>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
          <span>{formatFileSize(originalSize)}</span>
          {resultSize && status === 'done' && (
            <>
              <span>→</span>
              <span className="text-green-600 font-medium">{formatFileSize(resultSize)}</span>
              {compressionRatio !== undefined && compressionRatio > 0 && (
                <span className="text-green-600 font-medium">(-{compressionRatio}%)</span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {status === 'processing' && <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />}
        {status === 'done' && <CheckCircle className="w-5 h-5 text-green-500" />}
        {status === 'done' && resultBlob && (
          <button onClick={handleDownload} className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Download">
            <Download className="w-4 h-4 text-blue-600" />
          </button>
        )}
        {onRemove && (
          <button onClick={onRemove} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Remove">
            <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
          </button>
        )}
      </div>
    </div>
  );
}
