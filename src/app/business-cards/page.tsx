import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function BusinessCardsPage() {
  const products = [
    { id: '1', title: 'Standard Matte', price: '199', color: 'bg-purple-200' },
    { id: '2', title: 'Glossy Finish', price: '249', color: 'bg-blue-200' },
    { id: '3', title: 'Premium Textured', price: '349', color: 'bg-gray-300' },
    { id: '4', title: 'Transparent PVC', price: '599', color: 'bg-teal-100' },
  ];

  return <CategoryLayout title="Business Cards" products={products} />;
}
