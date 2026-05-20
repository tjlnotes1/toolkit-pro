export interface ConvertPage {
  from: string;
  to: string;
  label: string;
  fromLabel: string;
  toLabel: string;
  description: string;
  volume: number;
}

export const formatConversions: ConvertPage[] = [
  { from: 'png', to: 'jpg', label: 'PNG to JPG', fromLabel: 'PNG', toLabel: 'JPG', description: 'Convert PNG images to JPG format with adjustable quality. Reduce file size while maintaining visual quality.', volume: 301000 },
  { from: 'png', to: 'webp', label: 'PNG to WebP', fromLabel: 'PNG', toLabel: 'WebP', description: 'Convert PNG to WebP for smaller file sizes and faster web loading. WebP offers superior compression.', volume: 90000 },
  { from: 'png', to: 'avif', label: 'PNG to AVIF', fromLabel: 'PNG', toLabel: 'AVIF', description: 'Convert PNG to AVIF — the next-gen image format with the best compression ratio available.', volume: 15000 },
  { from: 'jpg', to: 'png', label: 'JPG to PNG', fromLabel: 'JPG', toLabel: 'PNG', description: 'Convert JPG to PNG for lossless quality and transparency support. Ideal for graphics and logos.', volume: 165000 },
  { from: 'jpg', to: 'webp', label: 'JPG to WebP', fromLabel: 'JPG', toLabel: 'WebP', description: 'Convert JPG images to WebP format for better compression. Perfect for web optimization.', volume: 60000 },
  { from: 'jpg', to: 'avif', label: 'JPG to AVIF', fromLabel: 'JPG', toLabel: 'AVIF', description: 'Convert JPG to AVIF for next-generation compression. Smaller files, same quality.', volume: 12000 },
  { from: 'webp', to: 'png', label: 'WebP to PNG', fromLabel: 'WebP', toLabel: 'PNG', description: 'Convert WebP images to PNG for maximum compatibility. Works with all image editors.', volume: 45000 },
  { from: 'webp', to: 'jpg', label: 'WebP to JPG', fromLabel: 'WebP', toLabel: 'JPG', description: 'Convert WebP to JPG for universal compatibility. JPG is supported everywhere.', volume: 33000 },
  { from: 'bmp', to: 'png', label: 'BMP to PNG', fromLabel: 'BMP', toLabel: 'PNG', description: 'Convert BMP bitmap images to PNG. Get smaller file sizes with lossless quality.', volume: 22000 },
  { from: 'gif', to: 'png', label: 'GIF to PNG', fromLabel: 'GIF', toLabel: 'PNG', description: 'Convert GIF images to PNG for better quality. Supports transparency.', volume: 18000 },
  { from: 'gif', to: 'jpg', label: 'GIF to JPG', fromLabel: 'GIF', toLabel: 'JPG', description: 'Convert GIF to JPG for smaller file sizes when transparency is not needed.', volume: 15000 },
  { from: 'heic', to: 'jpg', label: 'HEIC to JPG', fromLabel: 'HEIC', toLabel: 'JPG', description: 'Convert iPhone HEIC photos to JPG. Universal compatibility for sharing and editing.', volume: 22000 },
  { from: 'heic', to: 'png', label: 'HEIC to PNG', fromLabel: 'HEIC', toLabel: 'PNG', description: 'Convert HEIC to PNG for lossless quality. Perfect for editing iPhone photos.', volume: 12000 },
  { from: 'tiff', to: 'png', label: 'TIFF to PNG', fromLabel: 'TIFF', toLabel: 'PNG', description: 'Convert TIFF images to PNG for web use. Maintains high quality with smaller file size.', volume: 15000 },
  { from: 'tiff', to: 'jpg', label: 'TIFF to JPG', fromLabel: 'TIFF', toLabel: 'JPG', description: 'Convert TIFF to JPG for easy sharing and web use.', volume: 10000 },
  { from: 'svg', to: 'png', label: 'SVG to PNG', fromLabel: 'SVG', toLabel: 'PNG', description: 'Convert SVG vector graphics to PNG raster images at any resolution.', volume: 28000 },
  { from: 'svg', to: 'jpg', label: 'SVG to JPG', fromLabel: 'SVG', toLabel: 'JPG', description: 'Convert SVG vectors to JPG format for use in non-vector contexts.', volume: 12000 },
  { from: 'png', to: 'ico', label: 'PNG to ICO', fromLabel: 'PNG', toLabel: 'ICO', description: 'Convert PNG to ICO for website favicons and desktop icons.', volume: 33000 },
  { from: 'jpg', to: 'ico', label: 'JPG to ICO', fromLabel: 'JPG', toLabel: 'ICO', description: 'Convert JPG images to ICO icon format for favicons.', volume: 15000 },
  { from: 'png', to: 'tiff', label: 'PNG to TIFF', fromLabel: 'PNG', toLabel: 'TIFF', description: 'Convert PNG to TIFF for print-quality images and professional use.', volume: 8000 },
  { from: 'jpg', to: 'tiff', label: 'JPG to TIFF', fromLabel: 'JPG', toLabel: 'TIFF', description: 'Convert JPG to TIFF for high-quality printing and archival.', volume: 6000 },
  { from: 'webp', to: 'png', label: 'WebP to PNG', fromLabel: 'WebP', toLabel: 'PNG', description: 'Convert WebP to PNG for full compatibility with image editors.', volume: 45000 },
  { from: 'avif', to: 'png', label: 'AVIF to PNG', fromLabel: 'AVIF', toLabel: 'PNG', description: 'Convert AVIF images to PNG for editing and compatibility.', volume: 8000 },
  { from: 'avif', to: 'jpg', label: 'AVIF to JPG', fromLabel: 'AVIF', toLabel: 'JPG', description: 'Convert AVIF to JPG for universal image compatibility.', volume: 6000 },
  { from: 'png', to: 'gif', label: 'PNG to GIF', fromLabel: 'PNG', toLabel: 'GIF', description: 'Convert PNG to GIF format for simple graphics and animations.', volume: 12000 },
  { from: 'jpg', to: 'gif', label: 'JPG to GIF', fromLabel: 'JPG', toLabel: 'GIF', description: 'Convert JPG images to GIF format.', volume: 8000 },
  { from: 'ico', to: 'png', label: 'ICO to PNG', fromLabel: 'ICO', toLabel: 'PNG', description: 'Convert ICO icon files to PNG images for editing.', volume: 18000 },
  { from: 'raw', to: 'jpg', label: 'RAW to JPG', fromLabel: 'RAW', toLabel: 'JPG', description: 'Convert camera RAW files to JPG for easy sharing and web use.', volume: 20000 },
  { from: 'raw', to: 'png', label: 'RAW to PNG', fromLabel: 'RAW', toLabel: 'PNG', description: 'Convert RAW photos to PNG for lossless quality.', volume: 8000 },
  { from: 'eps', to: 'png', label: 'EPS to PNG', fromLabel: 'EPS', toLabel: 'PNG', description: 'Convert EPS vector files to PNG raster images.', volume: 15000 },
  { from: 'eps', to: 'jpg', label: 'EPS to JPG', fromLabel: 'EPS', toLabel: 'JPG', description: 'Convert EPS graphics to JPG format.', volume: 10000 },
];

export function getConvertPage(slug: string): ConvertPage | undefined {
  return formatConversions.find(c => `${c.from}-to-${c.to}` === slug);
}

export function getAllConvertSlugs(): string[] {
  return formatConversions.map(c => `${c.from}-to-${c.to}`);
}
