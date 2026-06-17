import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function MarketingMaterialsPage() {
  const products = [
    { id: '25', title: 'A4 Flyers', price: '499', color: 'bg-purple-200' },
    { id: '26', title: 'Tri-Fold Brochures', price: '899', color: 'bg-cyan-200' },
    { id: '27', title: 'Posters (A3)', price: '399', color: 'bg-rose-200' },
    { id: '28', title: 'Standee Banners', price: '1999', color: 'bg-slate-300' },
  ];

  return <CategoryLayout title="Marketing Materials" products={products} />;
}
