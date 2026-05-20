'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Image, ChevronDown } from 'lucide-react';

const tools = [
  { name: 'Image Compressor', href: '/compress', icon: '📦' },
  { name: 'Image Resizer', href: '/resize', icon: '📐' },
  { name: 'Image Cropper', href: '/crop', icon: '✂️' },
  { name: 'Format Converter', href: '/convert/png-to-jpg', icon: '🔄' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Image className="w-5 h-5 text-white" />
            </div>
            ToolKit <span className="text-blue-600">Pro</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <div className="relative" onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-gray-50">
                Tools <ChevronDown className="w-4 h-4" />
              </button>
              {toolsOpen && (
                <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 mt-1">
                  {tools.map((tool) => (
                    <Link key={tool.href} href={tool.href} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                      <span className="text-lg">{tool.icon}</span>
                      {tool.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/blog" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-gray-50">Blog</Link>
            <Link href="/pricing" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-gray-50">Pricing</Link>
            <Link href="/pricing" className="ml-2 btn-primary text-sm !py-2 !px-4">Get Pro</Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50" onClick={() => setMobileOpen(false)}>
                <span>{tool.icon}</span> {tool.name}
              </Link>
            ))}
            <Link href="/blog" className="block px-4 py-3 text-gray-700 hover:bg-blue-50" onClick={() => setMobileOpen(false)}>Blog</Link>
            <Link href="/pricing" className="block px-4 py-3 text-gray-700 hover:bg-blue-50" onClick={() => setMobileOpen(false)}>Pricing</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
