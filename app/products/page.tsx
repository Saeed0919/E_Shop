'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';

const allProducts = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 249.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background%2C%20high-end%20audio%20equipment%20with%20minimalist%20aesthetic&width=400&height=400&seq=prod-01&orientation=squarish',
    rating: 4.8,
    reviews: 124,
    badge: '20% OFF',
    category: 'electronics'
  },
  {
    id: '2',
    name: 'Stylish Leather Handbag',
    price: 89.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20brown%20leather%20handbag%20with%20gold%20hardware%20details%2C%20premium%20quality%20craftsmanship%2C%20sophisticated%20design%20for%20modern%20women%2C%20clean%20product%20photography%20on%20white%20background&width=400&height=400&seq=prod-02&orientation=squarish',
    rating: 4.9,
    reviews: 89,
    category: 'fashion'
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 299.99,
    originalPrice: 349.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background&width=400&height=400&seq=prod-03&orientation=squarish',
    rating: 4.7,
    reviews: 203,
    badge: 'BESTSELLER',
    category: 'electronics'
  },
  {
    id: '4',
    name: 'Designer Sunglasses',
    price: 149.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Luxury%20designer%20sunglasses%20with%20tortoiseshell%20frames%2C%20premium%20UV%20protection%20lenses%2C%20sophisticated%20eyewear%20fashion%20accessory%2C%20professional%20product%20photography&width=400&height=400&seq=prod-04&orientation=squarish',
    rating: 4.6,
    reviews: 156,
    category: 'fashion'
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    price: 79.99,
    originalPrice: 99.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Portable%20bluetooth%20speaker%20with%20modern%20design%2C%20premium%20sound%20quality%2C%20compact%20wireless%20audio%20device%20with%20sleek%20finish%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=prod-05&orientation=squarish',
    rating: 4.5,
    reviews: 98,
    badge: 'NEW',
    category: 'electronics'
  },
  {
    id: '6',
    name: 'Ceramic Plant Pot Set',
    price: 34.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20ceramic%20plant%20pots%20in%20neutral%20colors%2C%20minimalist%20home%20decor%20accessories%2C%20contemporary%20pottery%20for%20indoor%20plants%2C%20clean%20product%20photography%20with%20white%20background&width=400&height=400&seq=prod-06&orientation=squarish',
    rating: 4.4,
    reviews: 67,
    category: 'home'
  },
  {
    id: '7',
    name: 'Running Shoes',
    price: 129.99,
    originalPrice: 159.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Athletic%20running%20shoes%20with%20modern%20design%2C%20breathable%20mesh%20material%2C%20comfortable%20sports%20footwear%20in%20neutral%20colors%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=prod-07&orientation=squarish',
    rating: 4.6,
    reviews: 134,
    badge: '18% OFF',
    category: 'sports'
  },
  {
    id: '8',
    name: 'Minimalist Watch',
    price: 199.99,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20minimalist%20wristwatch%20with%20clean%20design%2C%20premium%20leather%20strap%2C%20sophisticated%20timepiece%20with%20modern%20aesthetic%2C%20luxury%20watch%20photography%20on%20white%20background&width=400&height=400&seq=prod-08&orientation=squarish',
    rating: 4.7,
    reviews: 89,
    category: 'fashion'
  }
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'home', name: 'Home & Garden' },
    { id: 'sports', name: 'Sports' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
            <p className="text-gray-600">Discover our complete collection of quality products</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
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

          {sortedProducts.length === 0 && (
            <div className="text-center py-16">
              <i className="ri-shopping-bag-line w-16 h-16 flex items-center justify-center text-gray-300 mx-auto mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your filters or search criteria.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}