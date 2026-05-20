// This file is for reference — the actual generateStaticParams should be in page.tsx
// But since the page is 'use client', we handle routing via the slug lookup in the component.

export const convertSlugs = [
  'png-to-jpg', 'png-to-webp', 'png-to-avif', 'png-to-ico', 'png-to-gif', 'png-to-tiff',
  'jpg-to-png', 'jpg-to-webp', 'jpg-to-avif', 'jpg-to-ico', 'jpg-to-gif', 'jpg-to-tiff',
  'webp-to-png', 'webp-to-jpg',
  'bmp-to-png', 'gif-to-png', 'gif-to-jpg',
  'heic-to-jpg', 'heic-to-png',
  'tiff-to-png', 'tiff-to-jpg',
  'svg-to-png', 'svg-to-jpg',
  'ico-to-png',
  'raw-to-jpg', 'raw-to-png',
  'eps-to-png', 'eps-to-jpg',
  'avif-to-png', 'avif-to-jpg',
];
