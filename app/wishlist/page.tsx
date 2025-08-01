'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import Link from 'next/link';

const initialWishlistItems = [
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 299.99,
    originalPrice: 349.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background&width=400&height=400&seq=wish-03&orientation=squarish',
    rating: 4.7,
    reviews: 203,
    badge: 'BESTSELLER'
  },
  {
    id: '4',
    name: 'Designer Sunglasses',
    price: 149.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Luxury%20designer%20sunglasses%20with%20tortoiseshell%20frames%2C%20premium%20UV%20protection%20lenses%2C%20sophisticated%20eyewear%20fashion%20accessory%2C%20professional%20product%20photography&width=400&height=400&seq=wish-04&orientation=squarish',
    rating: 4.6,
    reviews: 156
  },
  {
    id: '8',
    name: 'Minimalist Watch',
    price: 199.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20minimalist%20wristwatch%20with%20clean%20design%2C%20premium%20leather%20strap%2C%20sophisticated%20timepiece%20with%20modern%20aesthetic%2C%20luxury%20watch%20photography%20on%20white%20background&width=400&height=400&seq=wish-08&orientation=squarish',
    rating: 4.7,
    reviews: 89
  }
];

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState(initialWishlistItems);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  const moveToCart = (id: string) => {
    removeFromWishlist(id);
    // In a real app, this would add to cart
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">My Wishlist</h1>
            <p className="text-gray-600">{wishlistItems.length} items saved for later</p>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-16">
              <i className="ri-heart-line w-16 h-16 flex items-center justify-center text-gray-300 mx-auto mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-600 mb-6">Save items you love to your wishlist.</p>
              <Link href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                      wishlistItems.forEach(item => moveToCart(item.id));
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Add All to Cart
                  </button>
                  <button 
                    onClick={() => setWishlistItems([])}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                
                <Link href="/products" className="text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
                  Continue Shopping
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <div key={item.id} className="relative">
                    <ProductCard
                      id={item.id}
                      name={item.name}
                      price={item.price}
                      originalPrice={item.originalPrice}
                      imageUrl={item.imageUrl}
                      rating={item.rating}
                      reviews={item.reviews}
                      badge={item.badge}
                    />
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors cursor-pointer z-10"
                    >
                      <i className="ri-close-line w-4 h-4 flex items-center justify-center"></i>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}