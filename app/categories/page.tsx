'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CategoryCard from '../../components/CategoryCard';

const allCategories = [
  {
    id: 'electronics',
    name: 'Electronics',
    productCount: 245,
    href: '/categories/electronics',
    imageUrl: 'https://readdy.ai/api/search-image?query=Modern%20electronic%20devices%20collection%20including%20smartphones%2C%20tablets%2C%20and%20gadgets%20arranged%20aesthetically%2C%20sleek%20technology%20products%20with%20clean%20design%2C%20contemporary%20digital%20lifestyle%20accessories%20on%20minimal%20background&width=400&height=400&seq=cat-elec&orientation=squarish'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    productCount: 189,
    href: '/categories/fashion',
    imageUrl: 'https://readdy.ai/api/search-image?query=Stylish%20fashion%20clothing%20and%20accessories%20arranged%20beautifully%2C%20trendy%20apparel%20collection%20with%20modern%20design%20elements%2C%20fashionable%20garments%20and%20accessories%20display%20with%20elegant%20styling&width=400&height=400&seq=cat-fash&orientation=squarish'
  },
  {
    id: 'home',
    name: 'Home & Garden',
    productCount: 167,
    href: '/categories/home',
    imageUrl: 'https://readdy.ai/api/search-image?query=Beautiful%20home%20decor%20items%20and%20garden%20accessories%2C%20cozy%20interior%20design%20elements%20with%20plants%20and%20decorative%20objects%2C%20modern%20home%20styling%20products%20arranged%20attractively&width=400&height=400&seq=cat-home&orientation=squarish'
  },
  {
    id: 'sports',
    name: 'Sports',
    productCount: 134,
    href: '/categories/sports',
    imageUrl: 'https://readdy.ai/api/search-image?query=Athletic%20sports%20equipment%20and%20fitness%20gear%20arranged%20professionally%2C%20workout%20accessories%20and%20sporting%20goods%20with%20dynamic%20energy%2C%20active%20lifestyle%20products%20with%20modern%20design&width=400&height=400&seq=cat-sport&orientation=squarish'
  },
  {
    id: 'books',
    name: 'Books',
    productCount: 98,
    href: '/categories/books',
    imageUrl: 'https://readdy.ai/api/search-image?query=Collection%20of%20books%20and%20educational%20materials%20arranged%20elegantly%2C%20academic%20and%20leisure%20reading%20materials%2C%20modern%20library%20aesthetic%20with%20clean%20background&width=400&height=400&seq=cat-books&orientation=squarish'
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    productCount: 156,
    href: '/categories/beauty',
    imageUrl: 'https://readdy.ai/api/search-image?query=Beauty%20and%20skincare%20products%20arranged%20beautifully%2C%20cosmetics%20and%20personal%20care%20items%20with%20elegant%20packaging%2C%20luxury%20beauty%20collection%20on%20clean%20background&width=400&height=400&seq=cat-beauty&orientation=squarish'
  },
  {
    id: 'toys',
    name: 'Toys & Games',
    productCount: 87,
    href: '/categories/toys',
    imageUrl: 'https://readdy.ai/api/search-image?query=Colorful%20toys%20and%20games%20collection%20for%20children%2C%20educational%20and%20fun%20play%20items%20arranged%20creatively%2C%20modern%20toy%20design%20with%20bright%20colors%20on%20clean%20background&width=400&height=400&seq=cat-toys&orientation=squarish'
  },
  {
    id: 'automotive',
    name: 'Automotive',
    productCount: 76,
    href: '/categories/automotive',
    imageUrl: 'https://readdy.ai/api/search-image?query=Automotive%20accessories%20and%20car%20care%20products%2C%20professional%20automotive%20tools%20and%20equipment%2C%20modern%20car%20accessories%20arranged%20neatly%20on%20clean%20background&width=400&height=400&seq=cat-auto&orientation=squarish'
  }
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse range of product categories and find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allCategories.map((category) => (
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

          <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Can't Find What You're Looking For?</h2>
            <p className="text-gray-600 mb-6">
              Use our search feature or contact our customer support team for assistance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="relative max-w-md">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 flex items-center justify-center"></i>
              </div>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}