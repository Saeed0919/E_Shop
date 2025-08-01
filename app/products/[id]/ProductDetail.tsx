'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductCard from '../../../components/ProductCard';
import Link from 'next/link';

const productData: Record<string, any> = {
  '1': {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    images: [
      'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background%2C%20high-end%20audio%20equipment%20with%20minimalist%20aesthetic%2C%20front%20view&width=600&height=600&seq=prod-1-1&orientation=squarish',
      'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20side%20view%20showing%20comfortable%20padding%20and%20adjustable%20headband%2C%20professional%20product%20photography%20with%20clean%20background%2C%20detailed%20view%20of%20premium%20materials&width=600&height=600&seq=prod-1-2&orientation=squarish',
      'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20showing%20control%20buttons%20and%20connectivity%20ports%2C%20detailed%20close-up%20product%20photography%20with%20clean%20white%20background&width=600&height=600&seq=prod-1-3&orientation=squarish'
    ],
    rating: 4.8,
    reviews: 124,
    description: 'Experience superior sound quality with these premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and comfortable over-ear design perfect for long listening sessions.',
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Premium leather ear cushions',
      'Bluetooth 5.0 connectivity',
      'Quick charge - 5 mins = 3 hours playback',
      'Built-in microphone for calls'
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Battery Life': '30 hours',
      'Charging Time': '2 hours',
      'Weight': '280g',
      'Connectivity': 'Bluetooth 5.0, USB-C'
    },
    inStock: true,
    badge: '20% OFF'
  },
  '2': {
    id: '2',
    name: 'Stylish Leather Handbag',
    price: 89.99,
    images: [
      'https://readdy.ai/api/search-image?query=Elegant%20brown%20leather%20handbag%20with%20gold%20hardware%20details%2C%20premium%20quality%20craftsmanship%2C%20sophisticated%20design%20for%20modern%20women%2C%20clean%20product%20photography%20on%20white%20background&width=600&height=600&seq=prod-2-1&orientation=squarish',
      'https://readdy.ai/api/search-image?query=Leather%20handbag%20interior%20view%20showing%20multiple%20compartments%20and%20premium%20lining%2C%20organized%20storage%20spaces%2C%20professional%20product%20photography&width=600&height=600&seq=prod-2-2&orientation=squarish'
    ],
    rating: 4.9,
    reviews: 89,
    description: 'Crafted from genuine leather, this elegant handbag combines style and functionality. Perfect for work or casual outings with multiple compartments for organization.',
    features: [
      'Genuine leather construction',
      'Multiple interior compartments',
      'Gold-tone hardware',
      'Adjustable shoulder strap',
      'Magnetic closure',
      'Dust bag included'
    ],
    specifications: {
      'Material': 'Genuine Leather',
      'Dimensions': '12" x 10" x 5"',
      'Strap Drop': '8 inches',
      'Weight': '1.2 lbs',
      'Color': 'Brown',
      'Care': 'Leather conditioner recommended'
    },
    inStock: true
  }
};

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = productData[productId];

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <Link href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
              Back to Products
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = [
    {
      id: '3',
      name: 'Smart Fitness Watch',
      price: 299.99,
      originalPrice: 349.99,
      imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background&width=400&height=400&seq=related-1&orientation=squarish',
      rating: 4.7,
      reviews: 203,
      badge: 'BESTSELLER'
    },
    {
      id: '4',
      name: 'Designer Sunglasses',
      price: 149.99,
      imageUrl: 'https://readdy.ai/api/search-image?query=Luxury%20designer%20sunglasses%20with%20tortoiseshell%20frames%2C%20premium%20UV%20protection%20lenses%2C%20sophisticated%20eyewear%20fashion%20accessory&width=400&height=400&seq=related-2&orientation=squarish',
      rating: 4.6,
      reviews: 156
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-900 cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link href="/products" className="hover:text-gray-900 cursor-pointer">Products</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-900">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="mb-4">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name}
                  className="w-full aspect-square object-cover object-top rounded-lg"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer ${
                      selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              {product.badge && (
                <span className="inline-block bg-red-500 text-white text-sm px-3 py-1 rounded-full mb-4">
                  {product.badge}
                </span>
              )}
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`${i < Math.floor(product.rating) ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'} w-5 h-5 flex items-center justify-center`}></i>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>

              <p className="text-gray-600 mb-8">{product.description}</p>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <i className="ri-subtract-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                </div>

                <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                  Add to Cart
                </button>

                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <i className="ri-heart-line w-5 h-5 flex items-center justify-center"></i>
                </button>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <i className="ri-truck-line w-4 h-4 flex items-center justify-center"></i>
                    <span>Free shipping on orders over $50</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="ri-arrow-go-back-line w-4 h-4 flex items-center justify-center"></i>
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <div className="border-b border-gray-200 mb-8">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`px-1 py-4 border-b-2 font-medium transition-colors cursor-pointer ${
                    activeTab === 'description'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`px-1 py-4 border-b-2 font-medium transition-colors cursor-pointer ${
                    activeTab === 'features'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Features
                </button>
                <button
                  onClick={() => setActiveTab('specifications')}
                  className={`px-1 py-4 border-b-2 font-medium transition-colors cursor-pointer ${
                    activeTab === 'specifications'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-1 py-4 border-b-2 font-medium transition-colors cursor-pointer ${
                    activeTab === 'reviews'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Reviews
                </button>
              </div>
            </div>

            <div className="max-w-4xl">
              {activeTab === 'description' && (
                <div>
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>
              )}

              {activeTab === 'features' && (
                <div>
                  <ul className="space-y-2">
                    {product.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center gap-3">
                        <i className="ri-check-line text-green-600 w-5 h-5 flex items-center justify-center"></i>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium text-gray-900">{key}:</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="space-y-6">
                    <div className="border-b border-gray-100 pb-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <i className="ri-user-line w-5 h-5 flex items-center justify-center text-gray-500"></i>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">Sarah Johnson</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className="ri-star-fill text-yellow-400 w-4 h-4 flex items-center justify-center"></i>
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600 mb-2">Amazing quality! Exactly what I was looking for. The sound quality is incredible and the battery lasts all day.</p>
                          <span className="text-sm text-gray-500">2 days ago</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-b border-gray-100 pb-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <i className="ri-user-line w-5 h-5 flex items-center justify-center text-gray-500"></i>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">Mike Chen</span>
                            <div className="flex items-center gap-1">
                              {[...Array(4)].map((_, i) => (
                                <i key={i} className="ri-star-fill text-yellow-400 w-4 h-4 flex items-center justify-center"></i>
                              ))}
                              <i className="ri-star-line text-gray-300 w-4 h-4 flex items-center justify-center"></i>
                            </div>
                          </div>
                          <p className="text-gray-600 mb-2">Great product overall. The noise cancellation works well and they're comfortable to wear for long periods.</p>
                          <span className="text-sm text-gray-500">1 week ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  imageUrl={product.imageUrl}
                  rating={product.rating}
                  reviews={product.reviews}
                  badge={product.badge}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}