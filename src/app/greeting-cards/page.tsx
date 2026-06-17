import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function GreetingCardsPage() {
  const products = [
    { id: '13', title: 'Holiday Cards', price: '149', color: 'bg-red-200' },
    { id: '14', title: 'Thank You Notes', price: '99', color: 'bg-blue-100' },
    { id: '15', title: 'Birthday Cards', price: '129', color: 'bg-yellow-200' },
    { id: '16', title: 'Custom Photo Cards', price: '199', color: 'bg-purple-100' },
  ];

  return <CategoryLayout title="Greeting Cards" products={products} />;
}
