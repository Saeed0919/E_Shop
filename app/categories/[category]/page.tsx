import CategoryProducts from './CategoryProducts';

export async function generateStaticParams() {
  return [
    { category: 'electronics' },
    { category: 'fashion' },
    { category: 'home' },
    { category: 'sports' },
    { category: 'books' },
    { category: 'beauty' },
    { category: 'toys' },
    { category: 'automotive' }
  ];
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  return <CategoryProducts category={params.category} />;
}