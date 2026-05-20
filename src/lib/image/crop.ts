export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CropResult {
  blob: Blob;
  originalSize: number;
  croppedSize: number;
  newWidth: number;
  newHeight: number;
}

export async function cropImage(
  file: File,
  area: CropArea,
  format: 'jpeg' | 'png' | 'webp' = 'png',
  quality: number = 90
): Promise<CropResult> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = area.width;
  canvas.height = area.height;

  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(
    bitmap,
    area.x, area.y, area.width, area.height,
    0, 0, area.width, area.height
  );

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => b ? resolve(b) : reject(new Error('Crop failed')),
      `image/${format}`,
      quality / 100
    );
  });

  return {
    blob,
    originalSize: file.size,
    croppedSize: blob.size,
    newWidth: area.width,
    newHeight: area.height,
  };
}
