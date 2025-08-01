'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';

const dealProducts = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background&width=400&height=400&seq=deal-01&orientation=squarish',
    rating: 4.8,
    reviews: 124,
    badge: '20% OFF',
    discount: 20,
    endTime: '2024-12-31T23:59:59'
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 299.99,
    originalPrice: 349.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background&width=400&height=400&seq=deal-02&orientation=squarish',
    rating: 4.7,
    reviews: 203,
    badge: '14% OFF',
    discount: 14,
    endTime: '2024-12-30T23:59:59'
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    price: 79.99,
    originalPrice: 99.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Portable%20bluetooth%20speaker%20with%20modern%20design%2C%20premium%20sound%20quality%2C%20compact%20wireless%20audio%20device%20with%20sleek%20finish%2C%20professional%20product%20photography&width=400&height=400&seq=deal-03&orientation=squarish',
    rating: 4.5,
    reviews: 98,
    badge: '20% OFF',
    discount: 20,
    endTime: '2024-12-29T23:59:59'
  },
  {
    id: '7',
    name: 'Running Shoes',
    price: 129.99,
    originalPrice: 159.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Athletic%20running%20shoes%20with%20modern%20design%2C%20breathable%20mesh%20material%2C%20comfortable%20sports%20footwear%20in%20neutral%20colors%2C%20professional%20product%20photography&width=400&height=400&seq=deal-04&orientation=squarish',
    rating: 4.6,
    reviews: 134,
    badge: '18% OFF',
    discount: 18,
    endTime: '2024-12-28T23:59:59'
  },
  {
    id: '9',
    name: 'Laptop Backpack',
    price: 59.99,
    originalPrice: 79.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Professional%20laptop%20backpack%20with%20modern%20design%2C%20durable%20materials%2C%20business%20and%20travel%20bag%20with%20multiple%20compartments%2C%20clean%20product%20photography&width=400&height=400&seq=deal-05&orientation=squarish',
    rating: 4.4,
    reviews: 87,
    badge: '25% OFF',
    discount: 25,
    endTime: '2024-12-27T23:59:59'
  },
  {
    id: '10',
    name: 'Wireless Charging Pad',
    price: 39.99,
    originalPrice: 59.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Sleek%20wireless%20charging%20pad%20with%20modern%20design%2C%20smartphone%20accessory%20with%20LED%20indicator%2C%20professional%20tech%20product%20photography%20on%20clean%20background&width=400&height=400&seq=deal-06&orientation=squarish',
    rating: 4.3,
    reviews: 156,
    badge: '33% OFF',
    discount: 33,
    endTime: '2024-12-26T23:59:59'
  }
];

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});

  const calculateTimeLeft = (endTime: string) => {
    const difference = +new Date(endTime) - +new Date();
    
    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      
      return `${days}d ${hours}h ${minutes}m`;
    }
    
    return 'Expired';
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="relative bg-gradient-to-r from-red-600 to-pink-600 py-16">
        <div className="px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Special Deals & Offers</h1>
            <p className="text-xl mb-8">Limited time offers on your favorite products. Don't miss out!</p>
            <div className="flex items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <i className="ri-time-line w-5 h-5 flex items-center justify-center"></i>
                <span>Limited Time</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-price-tag-3-line w-5 h-5 flex items-center justify-center"></i>
                <span>Up to 50% Off</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-truck-line w-5 h-5 flex items-center justify-center"></i>
                <span>Free Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Flash Deals</h2>
            <p className="text-gray-600">Hurry up! These deals won't last long</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {dealProducts.map((product) => (
              <div key={product.id} className="relative">
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-20">
                  Ends: {calculateTimeLeft(product.endTime)}
                </div>
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  imageUrl={product.imageUrl}
                  rating={product.rating}
                  reviews={product.reviews}
                  badge={product.badge}
                />
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Newsletter Exclusive</h3>
              <p className="mb-6">Subscribe to get 10% off your first order plus exclusive deals</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900"
                />
                <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-semibold whitespace-nowrap cursor-pointer">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Bulk Orders</h3>
              <p className="mb-6">Special pricing for bulk orders. Contact us for custom quotes</p>
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 font-semibold whitespace-nowrap cursor-pointer">
                Get Quote
              </button>
            </div>
          </div>

          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Deal Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <i className="ri-smartphone-line w-8 h-8 flex items-center justify-center text-blue-600 mx-auto mb-3"></i>
                <h3 className="font-semibold text-gray-900 mb-1">Electronics</h3>
                <p className="text-sm text-red-600">Up to 40% off</p>
              </div>
              
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <i className="ri-shirt-line w-8 h-8 flex items-center justify-center text-blue-600 mx-auto mb-3"></i>
                <h3 className="font-semibold text-gray-900 mb-1">Fashion</h3>
                <p className="text-sm text-red-600">Up to 50% off</p>
              </div>
              
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <i className="ri-home-4-line w-8 h-8 flex items-center justify-center text-blue-600 mx-auto mb-3"></i>
                <h3 className="font-semibold text-gray-900 mb-1">Home & Garden</h3>
                <p className="text-sm text-red-600">Up to 30% off</p>
              </div>
              
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <i className="ri-run-line w-8 h-8 flex items-center justify-center text-blue-600 mx-auto mb-3"></i>
                <h3 className="font-semibold text-gray-900 mb-1">Sports</h3>
                <p className="text-sm text-red-600">Up to 35% off</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}