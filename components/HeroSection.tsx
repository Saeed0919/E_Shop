'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20minimalist%20e-commerce%20background%20with%20clean%20geometric%20shapes%20and%20soft%20gradients%20in%20blue%20and%20white%20tones%2C%20professional%20shopping%20atmosphere%20with%20subtle%20product%20elements%20scattered%20around%2C%20bright%20lighting%20with%20contemporary%20design%20elements%2C%20spacious%20layout%20with%20breathing%20room%20for%20text%20overlay%20on%20the%20left%20side%2C%20sophisticated%20color%20palette&width=1400&height=800&seq=hero-bg-001&orientation=landscape')`
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative w-full px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Discover Amazing Products
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Shop the latest trends with unbeatable prices and premium quality. Your satisfaction is our priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products" className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center whitespace-nowrap cursor-pointer">
                  Shop Now
                </Link>
                <Link href="/categories" className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-lg hover:bg-white/20 transition-colors font-semibold text-center whitespace-nowrap cursor-pointer">
                  Browse Categories
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-8 text-white/80">
                <div className="flex items-center gap-2">
                  <i className="ri-truck-line w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-arrow-go-back-line w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm">Easy Returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-shield-check-line w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm">Secure Payment</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}