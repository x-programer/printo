import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function CustomStickersPage() {
  const products = [
    { id: '21', title: 'Die-Cut Stickers', price: '199', color: 'bg-green-200' },
    { id: '22', title: 'Holographic Stickers', price: '299', color: 'bg-fuchsia-200' },
    { id: '23', title: 'Clear Roll Labels', price: '399', color: 'bg-sky-100' },
    { id: '24', title: 'Bumper Stickers', price: '249', color: 'bg-yellow-300' },
  ];

  return <CategoryLayout title="Custom Stickers" products={products} />;
}
