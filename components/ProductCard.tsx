
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export default function ProductCard({ 
  id, 
  name, 
  price, 
  originalPrice, 
  imageUrl, 
  rating, 
  reviews, 
  badge 
}: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    
    // Simulate adding to cart
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(true);
      
      // Hide success message after 2 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    }, 500);
  };

  const handleAddToWishlist = () => {
    setIsLiked(!isLiked);
    // Here you could add logic to actually add/remove from wishlist
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow group relative">
      {/* Success notification */}
      {showSuccess && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded-full z-20 animate-pulse">
          Added to cart!
        </div>
      )}
      
      <div className="relative">
        {badge && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-10">
            {badge}
          </span>
        )}
        <button 
          onClick={handleAddToWishlist}
          className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10 cursor-pointer"
        >
          <i className={`${isLiked ? 'ri-heart-fill text-red-500' : 'ri-heart-line text-gray-600'} w-4 h-4 flex items-center justify-center`}></i>
        </button>
        
        <Link href={`/products/${id}`} className="cursor-pointer">
          <div className="aspect-square overflow-hidden rounded-t-lg">
            <img 
              src={imageUrl} 
              alt={name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      </div>
      
      <div className="p-4">
        <Link href={`/products/${id}`} className="cursor-pointer">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`${i < Math.floor(rating) ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'} w-4 h-4 flex items-center justify-center`}></i>
            ))}
          </div>
          <span className="text-sm text-gray-500">({reviews})</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
            )}
          </div>
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`px-3 py-1.5 text-white text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              isAdding 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isAdding ? (
              <div className="flex items-center gap-2">
                <i className="ri-loader-4-line w-4 h-4 flex items-center justify-center animate-spin"></i>
                Adding...
              </div>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
