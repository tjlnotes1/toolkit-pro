import Link from 'next/link';

const tools = [
  { name: 'Image Compressor', description: 'Reduce image file size without losing quality. Supports JPG, PNG, WebP.', href: '/compress', icon: '📦', color: 'bg-blue-50 text-blue-600' },
  { name: 'Image Resizer', description: 'Resize images to any dimension. Perfect for social media and web.', href: '/resize', icon: '📐', color: 'bg-green-50 text-green-600' },
  { name: 'Image Cropper', description: 'Crop images to remove unwanted areas or change aspect ratio.', href: '/crop', icon: '✂️', color: 'bg-purple-50 text-purple-600' },
  { name: 'PNG to JPG', description: 'Convert PNG to JPG with adjustable quality. Reduce file size.', href: '/convert/png-to-jpg', icon: '🖼️', color: 'bg-orange-50 text-orange-600' },
  { name: 'JPG to PNG', description: 'Convert JPG to PNG for lossless quality and transparency.', href: '/convert/jpg-to-png', icon: '🎨', color: 'bg-pink-50 text-pink-600' },
  { name: 'PNG to WebP', description: 'Convert PNG to WebP for faster web loading.', href: '/convert/png-to-webp', icon: '⚡', color: 'bg-yellow-50 text-yellow-600' },
  { name: 'WebP to PNG', description: 'Convert WebP to PNG for universal compatibility.', href: '/convert/webp-to-png', icon: '🔄', color: 'bg-teal-50 text-teal-600' },
  { name: 'HEIC to JPG', description: 'Convert iPhone HEIC photos to JPG format.', href: '/convert/heic-to-jpg', icon: '📱', color: 'bg-indigo-50 text-indigo-600' },
  { name: 'SVG to PNG', description: 'Convert SVG vector graphics to PNG raster images.', href: '/convert/svg-to-png', icon: '🖼️', color: 'bg-red-50 text-red-600' },
];

const features = [
  { title: '100% Free', description: 'All tools are free to use. No hidden fees.', icon: '🆓' },
  { title: 'No Signup', description: 'Start using tools instantly. No account needed.', icon: '🚀' },
  { title: 'Privacy First', description: 'Images are processed in your browser. Never uploaded.', icon: '🔒' },
  { title: 'Lightning Fast', description: 'Client-side processing means instant results.', icon: '⚡' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Free Online <span className="text-blue-600">Image Tools</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
              Compress, resize, crop, and convert images instantly in your browser.
              No signup required. 100% private.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/compress" className="btn-primary text-lg">
                Start Compressing →
              </Link>
              <Link href="#tools" className="btn-secondary text-lg">
                Browse All Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="text-center p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-900">{f.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">All Image Tools</h2>
          <p className="mt-3 text-gray-600">Everything you need to process images online</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="tool-card">
              <div className={`w-12 h-12 ${tool.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                {tool.icon}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">{tool.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SEO Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Use ToolKit Pro?</h2>
        <div className="prose prose-gray max-w-none">
          <p>ToolKit Pro is a free online image processing platform that works entirely in your browser. Unlike other tools that upload your images to external servers, ToolKit Pro processes everything locally on your device, ensuring complete privacy and lightning-fast results.</p>
          <h3>Supported Formats</h3>
          <p>We support all major image formats including JPG, PNG, WebP, GIF, BMP, TIFF, SVG, HEIC, AVIF, and more. Whether you need to compress images for faster website loading, resize photos for social media, or convert between formats, ToolKit Pro has you covered.</p>
          <h3>How It Works</h3>
          <p>Simply drag and drop your images, adjust the settings, and download the results. No account creation, no file uploads to external servers, no watermarks on free tier. It&apos;s that simple.</p>
        </div>
      </section>
    </div>
  );
}
