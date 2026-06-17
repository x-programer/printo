import { CategoryLayout } from '@/components/category/CategoryLayout';

export default function WeddingInvitationsPage() {
  const products = [
    { id: '9', title: 'Classic Floral', price: '299', color: 'bg-pink-100' },
    { id: '10', title: 'Minimalist Gold Foil', price: '499', color: 'bg-amber-100' },
    { id: '11', title: 'Rustic Kraft Paper', price: '249', color: 'bg-orange-100' },
    { id: '12', title: 'Modern Acrylic', price: '899', color: 'bg-slate-200' },
  ];

  return <CategoryLayout title="Wedding Invitations" products={products} />;
}
