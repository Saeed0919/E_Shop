'use client';

import Link from 'next/link';

interface CategoryCardProps {
  id: string;
  name: string;
  imageUrl: string;
  productCount: number;
  href?: string;
}

export default function CategoryCard({ id, name, imageUrl, productCount, href }: CategoryCardProps) {
  const linkPath = href || `/categories/${id}`;
  
  return (
    <Link href={linkPath} className="group cursor-pointer">
      <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow overflow-hidden">
        <div className="aspect-square overflow-hidden">
          <img 
            src={imageUrl} 
            alt={name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 text-center">
          <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-gray-500">{productCount} products</p>
        </div>
      </div>
    </Link>
  );
}