export interface ConvertOptions {
  format: 'jpeg' | 'png' | 'webp' | 'avif';
  quality: number;
}

export interface ConvertResult {
  blob: Blob;
  originalFormat: string;
  newFormat: string;
  originalSize: number;
  newSize: number;
}

export async function convertImage(
  file: File,
  options: ConvertOptions
): Promise<ConvertResult> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => b ? resolve(b) : reject(new Error('Conversion failed')),
      `image/${options.format}`,
      options.quality / 100
    );
  });

  return {
    blob,
    originalFormat: file.type.split('/')[1] || 'unknown',
    newFormat: options.format,
    originalSize: file.size,
    newSize: blob.size,
  };
}
