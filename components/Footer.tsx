'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-pacifico)' }}>logo</h3>
            <p className="text-gray-300 text-sm mb-4">Your trusted online shopping destination for quality products at amazing prices.</p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                <i className="ri-facebook-fill w-5 h-5 flex items-center justify-center"></i>
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                <i className="ri-twitter-fill w-5 h-5 flex items-center justify-center"></i>
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                <i className="ri-instagram-fill w-5 h-5 flex items-center justify-center"></i>
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                <i className="ri-youtube-fill w-5 h-5 flex items-center justify-center"></i>
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/products" className="block text-gray-300 hover:text-white cursor-pointer">All Products</Link>
              <Link href="/categories" className="block text-gray-300 hover:text-white cursor-pointer">Categories</Link>
              <Link href="/deals" className="block text-gray-300 hover:text-white cursor-pointer">Special Deals</Link>
              <Link href="/new-arrivals" className="block text-gray-300 hover:text-white cursor-pointer">New Arrivals</Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <div className="space-y-2">
              <Link href="/contact" className="block text-gray-300 hover:text-white cursor-pointer">Contact Us</Link>
              <Link href="/shipping" className="block text-gray-300 hover:text-white cursor-pointer">Shipping Info</Link>
              <Link href="/returns" className="block text-gray-300 hover:text-white cursor-pointer">Returns & Exchanges</Link>
              <Link href="/faq" className="block text-gray-300 hover:text-white cursor-pointer">FAQ</Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-300 text-sm mb-4">Subscribe to get special offers and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-800 text-white border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-lg whitespace-nowrap cursor-pointer">
                <i className="ri-send-plane-line w-4 h-4 flex items-center justify-center"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 logo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}