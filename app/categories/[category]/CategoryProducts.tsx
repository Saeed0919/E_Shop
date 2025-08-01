'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductCard from '../../../components/ProductCard';
import Link from 'next/link';

const categoryData: Record<string, any> = {
  electronics: {
    name: 'Electronics',
    description: 'Latest technology and electronic devices',
    products: [
      {
        id: '1',
        name: 'Premium Wireless Headphones',
        price: 199.99,
        originalPrice: 249.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20wireless%20headphones%20with%20sleek%20modern%20design%2C%20black%20and%20silver%20colors%2C%20studio%20quality%2C%20professional%20product%20photography%20with%20clean%20white%20background%2C%20high-end%20audio%20equipment%20with%20minimalist%20aesthetic&width=400&height=400&seq=elec-01&orientation=squarish',
        rating: 4.8,
        reviews: 124,
        badge: '20% OFF'
      },
      {
        id: '3',
        name: 'Smart Fitness Watch',
        price: 299.99,
        originalPrice: 349.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20smartwatch%20with%20black%20sport%20band%2C%20digital%20display%20showing%20fitness%20metrics%2C%20sleek%20technology%20design%2C%20professional%20product%20shot%20on%20clean%20background&width=400&height=400&seq=elec-03&orientation=squarish',
        rating: 4.7,
        reviews: 203,
        badge: 'BESTSELLER'
      },
      {
        id: '5',
        name: 'Bluetooth Speaker',
        price: 79.99,
        originalPrice: 99.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Portable%20bluetooth%20speaker%20with%20modern%20design%2C%20premium%20sound%20quality%2C%20compact%20wireless%20audio%20device%20with%20sleek%20finish%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=elec-05&orientation=squarish',
        rating: 4.5,
        reviews: 98,
        badge: 'NEW'
      },
      {
        id: '9',
        name: 'Wireless Charging Pad',
        price: 49.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20wireless%20charging%20pad%20with%20sleek%20design%2C%20premium%20materials%2C%20smartphone%20charging%20station%20with%20LED%20indicator%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=elec-09&orientation=squarish',
        rating: 4.4,
        reviews: 67
      }
    ]
  },
  fashion: {
    name: 'Fashion',
    description: 'Trendy clothing and accessories',
    products: [
      {
        id: '2',
        name: 'Stylish Leather Handbag',
        price: 89.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20brown%20leather%20handbag%20with%20gold%20hardware%20details%2C%20premium%20quality%20craftsmanship%2C%20sophisticated%20design%20for%20modern%20women%2C%20clean%20product%20photography%20on%20white%20background&width=400&height=400&seq=fash-02&orientation=squarish',
        rating: 4.9,
        reviews: 89
      },
      {
        id: '4',
        name: 'Designer Sunglasses',
        price: 149.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Luxury%20designer%20sunglasses%20with%20tortoiseshell%20frames%2C%20premium%20UV%20protection%20lenses%2C%20sophisticated%20eyewear%20fashion%20accessory%2C%20professional%20product%20photography&width=400&height=400&seq=fash-04&orientation=squarish',
        rating: 4.6,
        reviews: 156
      },
      {
        id: '8',
        name: 'Minimalist Watch',
        price: 199.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20minimalist%20wristwatch%20with%20clean%20design%2C%20premium%20leather%20strap%2C%20sophisticated%20timepiece%20with%20modern%20aesthetic%2C%20luxury%20watch%20photography%20on%20white%20background&width=400&height=400&seq=fash-08&orientation=squarish',
        rating: 4.7,
        reviews: 89
      },
      {
        id: '10',
        name: 'Classic Wool Scarf',
        price: 39.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Luxurious%20wool%20scarf%20in%20neutral%20tones%2C%20soft%20cashmere%20blend%20material%2C%20elegant%20winter%20accessory%20with%20sophisticated%20draping%2C%20professional%20fashion%20photography%20on%20clean%20background&width=400&height=400&seq=fash-10&orientation=squarish',
        rating: 4.5,
        reviews: 43
      }
    ]
  },
  home: {
    name: 'Home & Garden',
    description: 'Beautiful items for your home and garden',
    products: [
      {
        id: '6',
        name: 'Ceramic Plant Pot Set',
        price: 34.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20ceramic%20plant%20pots%20in%20neutral%20colors%2C%20minimalist%20home%20decor%20accessories%2C%20contemporary%20pottery%20for%20indoor%20plants%2C%20clean%20product%20photography%20with%20white%20background&width=400&height=400&seq=home-06&orientation=squarish',
        rating: 4.4,
        reviews: 67
      },
      {
        id: '11',
        name: 'Aromatherapy Diffuser',
        price: 59.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20essential%20oil%20diffuser%20with%20wood%20grain%20finish%2C%20wellness%20and%20relaxation%20device%2C%20spa-like%20home%20accessory%20with%20LED%20lighting%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=home-11&orientation=squarish',
        rating: 4.6,
        reviews: 89
      },
      {
        id: '12',
        name: 'Decorative Throw Pillows',
        price: 24.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Stylish%20decorative%20throw%20pillows%20in%20coordinated%20colors%2C%20soft%20fabric%20cushions%20for%20home%20decor%2C%20modern%20interior%20design%20accessories%20arranged%20beautifully%2C%20professional%20home%20styling%20photography&width=400&height=400&seq=home-12&orientation=squarish',
        rating: 4.3,
        reviews: 56
      }
    ]
  },
  sports: {
    name: 'Sports',
    description: 'Equipment and gear for active lifestyle',
    products: [
      {
        id: '7',
        name: 'Running Shoes',
        price: 129.99,
        originalPrice: 159.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Athletic%20running%20shoes%20with%20modern%20design%2C%20breathable%20mesh%20material%2C%20comfortable%20sports%20footwear%20in%20neutral%20colors%2C%20professional%20product%20photography%20on%20clean%20background&width=400&height=400&seq=sport-07&orientation=squarish',
        rating: 4.6,
        reviews: 134,
        badge: '18% OFF'
      },
      {
        id: '13',
        name: 'Yoga Mat',
        price: 49.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Premium%20yoga%20mat%20in%20calming%20color%2C%20non-slip%20exercise%20equipment%2C%20fitness%20and%20wellness%20accessory%20for%20home%20workouts%2C%20professional%20product%20photography%20with%20clean%20background&width=400&height=400&seq=sport-13&orientation=squarish',
        rating: 4.7,
        reviews: 112
      },
      {
        id: '14',
        name: 'Water Bottle',
        price: 19.99,
        imageUrl: 'https://readdy.ai/api/search-image?query=Stainless%20steel%20water%20bottle%20with%20modern%20design%2C%20insulated%20hydration%20bottle%20for%20sports%20and%20fitness%2C%20sleek%20reusable%20drinkware%20with%20premium%20finish%2C%20professional%20product%20shot&width=400&height=400&seq=sport-14&orientation=squarish',
        rating: 4.5,
        reviews: 78
      }
    ]
  }
};

interface CategoryProductsProps {
  category: string;
}

export default function CategoryProducts({ category }: CategoryProductsProps) {
  const [sortBy, setSortBy] = useState('featured');
  
  const categoryInfo = categoryData[category];
  
  if (!categoryInfo) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
            <Link href="/categories" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
              View All Categories
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const sortedProducts = [...categoryInfo.products].sort((a, b) => {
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
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-900 cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link href="/categories" className="hover:text-gray-900 cursor-pointer">Categories</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-900">{categoryInfo.name}</span>
          </nav>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{categoryInfo.name}</h1>
            <p className="text-gray-600">{categoryInfo.description}</p>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">{sortedProducts.length} products found</span>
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
        </div>
      </div>

      <Footer />
    </div>
  );
}