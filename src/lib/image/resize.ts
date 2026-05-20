export interface ResizeOptions {
  width: number;
  height: number;
  maintainAspectRatio: boolean;
  format?: 'jpeg' | 'png' | 'webp';
  quality?: number;
}

export interface ResizeResult {
  blob: Blob;
  originalWidth: number;
  originalHeight: number;
  newWidth: number;
  newHeight: number;
  originalSize: number;
  newSize: number;
}

export async function resizeImage(
  file: File,
  options: ResizeOptions
): Promise<ResizeResult> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');

  let { width, height } = bitmap;
  const originalWidth = width;
  const originalHeight = height;

  if (options.maintainAspectRatio) {
    const aspectRatio = width / height;
    if (options.width / options.height > aspectRatio) {
      height = options.height;
      width = Math.round(height * aspectRatio);
    } else {
      width = options.width;
      height = Math.round(width / aspectRatio);
    }
  } else {
    width = options.width;
    height = options.height;
  }

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0, width, height);

  const outputFormat = options.format || 'png';
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => b ? resolve(b) : reject(new Error('Resize failed')),
      `image/${outputFormat}`,
      (options.quality || 90) / 100
    );
  });

  return {
    blob,
    originalWidth,
    originalHeight,
    newWidth: width,
    newHeight: height,
    originalSize: file.size,
    newSize: blob.size,
  };
}
