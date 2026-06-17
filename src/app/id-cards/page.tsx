import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function IDCardsPage() {
  const products = [
    { id: '5', title: 'Standard Employee ID', price: '99', color: 'bg-blue-200' },
    { id: '6', title: 'RFID Access Cards', price: '199', color: 'bg-indigo-200' },
    { id: '7', title: 'Visitor Passes', price: '49', color: 'bg-yellow-100' },
    { id: '8', title: 'Custom Lanyards', price: '149', color: 'bg-green-100' },
  ];

  return <CategoryLayout title="ID Cards & Lanyards" products={products} />;
}
