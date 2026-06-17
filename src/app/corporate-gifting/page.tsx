import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function CorporateGiftingPage() {
  const products = [
    { id: '17', title: 'Customized Pens', price: '299', color: 'bg-gray-300' },
    { id: '18', title: 'Premium Notebooks', price: '499', color: 'bg-stone-200' },
    { id: '19', title: 'Branded Mugs', price: '349', color: 'bg-orange-100' },
    { id: '20', title: 'Gift Hampers', price: '1499', color: 'bg-red-100' },
  ];

  return <CategoryLayout title="Corporate Gifting" products={products} />;
}
