import { HeroSection } from '@/components/home/HeroSection';
import { BusinessNeeds } from '@/components/home/BusinessNeeds';
import { PopularCategories } from '@/components/home/PopularCategories';
import { ProductGrid } from '@/components/home/ProductGrid';
import { PromotionalStrip } from '@/components/home/PromotionalStrip';
import { Testimonials } from '@/components/home/Testimonials';
import { ValuePropositions } from '@/components/home/ValuePropositions';
import { TrustedBy } from '@/components/home/TrustedBy';
import { BlogSection } from '@/components/home/BlogSection';
import { Promos } from '@/components/home/Promos';
import { SEOSection } from '@/components/home/SEOSection';
import { FAQ } from '@/components/home/FAQ';

const bestSellers = [
  { id: '1', title: 'Matte Business Cards', colorClass: 'bg-purple-200' },
  { id: '2', title: 'Photo Mugs', colorClass: 'bg-orange-200' },
  { id: '3', title: 'Custom Lanyards', colorClass: 'bg-blue-200' },
  { id: '4', title: 'Standard ID Cards', colorClass: 'bg-green-200' },
];

const newLaunches = [
  { id: '5', title: 'Transparent Business Cards', colorClass: 'bg-teal-200' },
  { id: '6', title: 'Premium Engraved Pens', colorClass: 'bg-yellow-200' },
  { id: '7', title: 'Eco-Friendly Tote Bags', colorClass: 'bg-amber-200' },
  { id: '8', title: 'Holographic Stickers', colorClass: 'bg-pink-200' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <BusinessNeeds />
      <PopularCategories />
      <ProductGrid title="Best Sellers" products={bestSellers} />
      <PromotionalStrip />
      <ProductGrid title="New Launches" products={newLaunches} />
      <Testimonials />
      <ValuePropositions />
      <TrustedBy />
      <BlogSection />
      <Promos />
      <SEOSection />
      <FAQ />
    </div>
  );
}
