'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

const initialCartItems = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    quantity: 2,
    imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background%2C%20high-end%20audio%20equipment%20with%20minimalist%20aesthetic&width=300&height=300&seq=cart-01&orientation=squarish'
  },
  {
    id: '2',
    name: 'Stylish Leather Handbag',
    price: 89.99,
    quantity: 1,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20brown%20leather%20handbag%20with%20gold%20hardware%20details%2C%20premium%20quality%20craftsmanship%2C%20sophisticated%20design%20for%20modern%20women%2C%20clean%20product%20photography%20on%20white%20background&width=300&height=300&seq=cart-02&orientation=squarish'
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    price: 79.99,
    originalPrice: 99.99,
    quantity: 1,
    imageUrl: 'https://readdy.ai/api/search-image?query=Portable%20bluetooth%20speaker%20with%20modern%20design%2C%20premium%20sound%20quality%2C%20compact%20wireless%20audio%20device%20with%20sleek%20finish%2C%20professional%20product%20photography%20on%20clean%20background&width=300&height=300&seq=cart-05&orientation=squarish'
  }
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Shopping Cart</h1>
            <p className="text-gray-600">{cartItems.length} items in your cart</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <i className="ri-shopping-cart-line w-16 h-16 flex items-center justify-center text-gray-300 mx-auto mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Start shopping to add items to your cart.</p>
              <Link href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="bg-white border rounded-lg p-6 shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 flex-shrink-0">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-full object-cover object-top rounded-lg"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-lg font-bold text-gray-900">${item.price}</span>
                            {item.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                              >
                                <i className="ri-subtract-line w-4 h-4 flex items-center justify-center"></i>
                              </button>
                              <span className="px-4 py-1 border-x border-gray-300">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                              >
                                <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                              </button>
                            </div>
                            
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-700 p-2 cursor-pointer"
                            >
                              <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                            </button>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold">
                        {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold text-gray-900">Total</span>
                        <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {subtotal < 50 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-800">
                        Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                      </p>
                    </div>
                  )}

                  <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                    <Link href="/checkout" className="block w-full h-full">
                      Proceed to Checkout
                    </Link>
                  </button>
                  
                  <Link href="/products" className="block w-full py-3 text-center text-blue-600 hover:text-blue-700 transition-colors mt-3 cursor-pointer">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}