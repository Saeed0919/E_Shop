'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import Link from 'next/link';

const featuredProducts = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background%2C%20high-end%20audio%20equipment%20with%20minimalist%20aesthetic%2C%20detailed%20view%20showing%20premium%20materials%20and%20craftsmanship&width=400&height=400&seq=product-001&orientation=squarish',
    rating: 4.8,
    reviews: 124,
    badge: '20% OFF'
  },
  {
    id: '2',
    name: 'Stylish Leather Handbag',
    price: 89.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20brown%20leather%20handbag%20with%20gold%20hardware%20details%2C%20premium%20quality%20craftsmanship%2C%20sophisticated%20design%20for%20modern%20women%2C%20clean%20product%20photography%20on%20white%20background%2C%20luxury%20fashion%20accessory%20with%20timeless%20appeal&width=400&height=400&seq=product-002&orientation=squarish',
    rating: 4.9,
    reviews: 89,
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 299.99,
    originalPrice: 349.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background%2C%20health%20and%20fitness%20tracking%20device%20with%20contemporary%20styling&width=400&height=400&seq=product-003&orientation=squarish',
    rating: 4.7,
    reviews: 203,
    badge: 'BESTSELLER'
  },
  {
    id: '4',
    name: 'Designer Sunglasses',
    price: 149.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Luxury%20designer%20sunglasses%20with%20tortoiseshell%20frames%2C%20premium%20UV%20protection%20lenses%2C%20sophisticated%20eyewear%20fashion%20accessory%2C%20professional%20product%20photography%20with%20clean%20background%2C%20high-end%20optical%20design%20with%20classic%20appeal&width=400&height=400&seq=product-004&orientation=squarish',
    rating: 4.6,
    reviews: 156,
  }
];

const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    productCount: 245,
    href: '/categories/electronics',
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20electronic%20devices%20collection%20including%20smartphones%2C%20tablets%2C%20and%20gadgets%20arranged%20aesthetically%2C%20sleek%20technology%20products%20with%20clean%20design%2C%20contemporary%20digital%20lifestyle%20accessories%20on%20minimal%20background&width=300&height=300&seq=cat-001&orientation=squarish'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    productCount: 189,
    href: '/categories/fashion',
    imageUrl: 'https://readdy.ai/api/search-image?query=Stylish%20fashion%20clothing%20and%20accessories%20arranged%20beautifully%2C%20trendy%20apparel%20collection%20with%20modern%20design%20elements%2C%20fashionable%20garments%20and%20accessories%20display%20with%20elegant%20styling%20and%20clean%20background&width=300&height=300&seq=cat-002&orientation=squarish'
  },
  {
    id: 'home',
    name: 'Home & Garden',
    productCount: 167,
    href: '/categories/home',
    imageUrl: 'https://readdy.ai/api/search-image?query=Beautiful%20home%20decor%20items%20and%20garden%20accessories%2C%20cozy%20interior%20design%20elements%20with%20plants%20and%20decorative%20objects%2C%20modern%20home%20styling%20products%20arranged%20attractively%20on%20clean%20background&width=300&height=300&seq=cat-003&orientation=squarish'
  },
  {
    id: 'sports',
    name: 'Sports',
    productCount: 134,
    href: '/categories/sports',
    imageUrl: 'https://readdy.ai/api/search-image?query=Athletic%20sports%20equipment%20and%20fitness%20gear%20arranged%20professionally%2C%20workout%20accessories%20and%20sporting%20goods%20with%20dynamic%20energy%2C%20active%20lifestyle%20products%20with%20modern%20design%20on%20clean%20background&width=300&height=300&seq=cat-004&orientation=squarish'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      
      {/* Featured Categories */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Discover our wide range of products across different categories</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                name={category.name}
                imageUrl={category.imageUrl}
                productCount={category.productCount}
                href={category.href}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-gray-600">Handpicked products just for you</p>
            </div>
            <Link href="/products" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer">
              View All Products
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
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
      </section>
      
      {/* Special Offers */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Special Offers</h2>
            <p className="text-lg mb-6 text-blue-100">Get up to 50% off on selected items this week!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/deals" className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Shop Deals
              </Link>
              <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-truck-line text-blue-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $50. Fast and reliable delivery.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-arrow-go-back-line text-green-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day return policy. No questions asked, hassle-free returns.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-customer-service-2-line text-purple-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer support. We're here to help you.</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}