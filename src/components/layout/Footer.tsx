import Link from 'next/link';

const tools = [
  { name: 'Image Compressor', href: '/compress' },
  { name: 'Image Resizer', href: '/resize' },
  { name: 'Image Cropper', href: '/crop' },
  { name: 'PNG to JPG', href: '/convert/png-to-jpg' },
  { name: 'JPG to PNG', href: '/convert/jpg-to-png' },
  { name: 'PNG to WebP', href: '/convert/png-to-webp' },
];

const resources = [
  { name: 'Blog', href: '/blog' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'API Documentation', href: '/pricing' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">ToolKit Pro</h3>
            <p className="text-sm leading-relaxed">Free online image tools for everyone. Compress, resize, crop, and convert images instantly.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Tools</h4>
            <ul className="space-y-2">
              {tools.map(t => <li key={t.href}><Link href={t.href} className="text-sm hover:text-white transition-colors">{t.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map(r => <li key={r.href}><Link href={r.href} className="text-sm hover:text-white transition-colors">{r.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ToolKit Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
