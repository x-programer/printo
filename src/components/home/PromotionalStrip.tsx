import Link from 'next/link';

export function PromotionalStrip() {
  return (
    <div className="w-full bg-primary py-3">
      <div className="container mx-auto px-4 text-center">
        <p className="text-white text-sm font-medium">
          🎉 <span className="font-bold">Special Offer:</span> Get 20% off on all Bulk Orders this week! Use code: <span className="bg-white/20 px-2 py-0.5 rounded ml-1">BULK20</span>
          <Link href="/category" className="ml-4 underline hover:text-purple-200 transition">Shop Now</Link>
        </p>
      </div>
    </div>
  );
}
