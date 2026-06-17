import Link from 'next/link';

interface Product {
  id: string;
  title: string;
  colorClass: string;
}

interface ProductGridProps {
  title: string;
  products: Product[];
}

export function ProductGrid({ title, products }: ProductGridProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">{title}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id}
              className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white block"
            >
              <div className="relative h-64 bg-gray-50 flex items-center justify-center p-4">
                {/* Crucial Detail: Personalize It Badge */}
                <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
                  Personalize it
                </div>
                
                {/* Image Placeholder */}
                <div className={`w-full h-full rounded-lg ${product.colorClass} opacity-80 group-hover:scale-105 transition-transform duration-500`}></div>
              </div>
              
              <div className="p-4 border-t border-gray-100">
                <h3 className="font-semibold text-gray-800 text-center group-hover:text-primary transition-colors text-lg">
                  {product.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
