export interface CompressOptions {
  quality: number;       // 1-100
  maxWidth?: number;
  maxHeight?: number;
  format?: 'jpeg' | 'png' | 'webp';
}

export interface CompressResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  width: number;
  height: number;
}

export async function compressImage(
  file: File,
  options: CompressOptions
): Promise<CompressResult> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');

  let { width, height } = bitmap;

  if (options.maxWidth && width > options.maxWidth) {
    const ratio = options.maxWidth / width;
    width = options.maxWidth;
    height = Math.round(height * ratio);
  }
  if (options.maxHeight && height > options.maxHeight) {
    const ratio = options.maxHeight / height;
    height = options.maxHeight;
    width = Math.round(width * ratio);
  }

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0, width, height);

  const outputFormat = options.format || (file.type === 'image/png' ? 'png' : 'jpeg');

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => b ? resolve(b) : reject(new Error('Compression failed')),
      `image/${outputFormat}`,
      options.quality / 100
    );
  });

  return {
    blob,
    originalSize: file.size,
    compressedSize: blob.size,
    compressionRatio: Math.round((1 - blob.size / file.size) * 100),
    width,
    height,
  };
}
