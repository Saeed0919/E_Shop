'use client';

import Link from 'next/link';
import { useState } from 'react';
import SignInModal from './SignInModal';
import SignUpModal from './SignUpModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  const handleSignInClick = () => {
    setIsUserMenuOpen(false);
    setIsSignInModalOpen(true);
  };

  const handleCreateAccountClick = () => {
    setIsUserMenuOpen(false);
    setIsSignUpModalOpen(true);
  };

  const switchToSignUp = () => {
    setIsSignInModalOpen(false);
    setIsSignUpModalOpen(true);
  };

  const switchToSignIn = () => {
    setIsSignUpModalOpen(false);
    setIsSignInModalOpen(true);
  };

  return (
    <>
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-pacifico)' }}>
              E Shop
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 whitespace-nowrap cursor-pointer">
                Home
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-gray-900 whitespace-nowrap cursor-pointer">
                Products
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-gray-900 whitespace-nowrap cursor-pointer">
                Categories
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-gray-900 whitespace-nowrap cursor-pointer">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 whitespace-nowrap cursor-pointer">
                Contact
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 flex items-center justify-center"></i>
              </div>
              
              <Link href="/wishlist" className="relative p-2 text-gray-600 hover:text-gray-900 cursor-pointer">
                <i className="ri-heart-line w-6 h-6 flex items-center justify-center"></i>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </Link>
              
              <Link href="/cart" className="relative p-2 text-gray-600 hover:text-gray-900 cursor-pointer">
                <i className="ri-shopping-cart-line w-6 h-6 flex items-center justify-center"></i>
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">5</span>
              </Link>
              
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-2 text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  <i className="ri-user-line w-6 h-6 flex items-center justify-center"></i>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm text-gray-600">Welcome!</p>
                    </div>
                    
                    <div className="py-2">
                      <button 
                        onClick={handleSignInClick}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer"
                      >
                        <i className="ri-login-circle-line w-4 h-4 flex items-center justify-center"></i>
                        Sign In
                      </button>
                      <button 
                        onClick={handleCreateAccountClick}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer"
                      >
                        <i className="ri-user-add-line w-4 h-4 flex items-center justify-center"></i>
                        Create Account
                      </button>
                    </div>

                    <div className="border-t border-gray-100 py-2">
                      <Link href="/account" className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer">
                        <i className="ri-user-settings-line w-4 h-4 flex items-center justify-center"></i>
                        My Profile
                      </Link>
                      <Link href="/account" className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer">
                        <i className="ri-shopping-bag-3-line w-4 h-4 flex items-center justify-center"></i>
                        My Orders
                      </Link>
                      <Link href="/wishlist" className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer">
                        <i className="ri-heart-line w-4 h-4 flex items-center justify-center"></i>
                        Wishlist
                      </Link>
                      <Link href="/account" className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer">
                        <i className="ri-settings-3-line w-4 h-4 flex items-center justify-center"></i>
                        Account Settings
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 py-2">
                      <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3 cursor-pointer">
                        <i className="ri-customer-service-2-line w-4 h-4 flex items-center justify-center"></i>
                        Help & Support
                      </button>
                      <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 cursor-pointer">
                        <i className="ri-logout-circle-line w-4 h-4 flex items-center justify-center"></i>
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button 
              className="md:hidden p-2 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className="ri-menu-line w-6 h-6 flex items-center justify-center"></i>
            </button>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden mt-4 pt-4 border-t">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="text-gray-700 hover:text-gray-900 py-2 cursor-pointer">
                  Home
                </Link>
                <Link href="/products" className="text-gray-700 hover:text-gray-900 py-2 cursor-pointer">
                  Products
                </Link>
                <Link href="/categories" className="text-gray-700 hover:text-gray-900 py-2 cursor-pointer">
                  Categories
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-gray-900 py-2 cursor-pointer">
                  About
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-gray-900 py-2 cursor-pointer">
                  Contact
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      <SignInModal 
        isOpen={isSignInModalOpen}
        onClose={() => setIsSignInModalOpen(false)}
        onSwitchToSignUp={switchToSignUp}
      />

      <SignUpModal 
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onSwitchToSignIn={switchToSignIn}
      />
    </>
  );
}