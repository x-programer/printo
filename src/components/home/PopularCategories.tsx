import Link from 'next/link';
import { CreditCard, BadgeIcon as IdCard, Heart, Image as ImageIcon, Gift, Sticker } from 'lucide-react';

export function PopularCategories() {
  const categories = [
    { name: "Standard Cards", icon: CreditCard },
    { name: "Transparent Cards", icon: IdCard },
    { name: "Wedding Cards", icon: Heart },
    { name: "Photo Cards", icon: ImageIcon },
    { name: "Loyalty Cards", icon: Gift },
    { name: "Stickers", icon: Sticker },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Popular Categories</h2>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <Link 
                href="/category" 
                key={index}
                className="flex flex-col items-center group w-24 md:w-32"
              >
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white text-primary transition-all duration-300 shadow-sm group-hover:shadow-lg transform group-hover:-translate-y-2 border-2 border-transparent group-hover:border-purple-200">
                  <Icon size={32} className="md:w-10 md:h-10" />
                </div>
                <span className="text-center font-medium text-gray-700 group-hover:text-primary transition-colors text-sm md:text-base">
                  {cat.name}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}
