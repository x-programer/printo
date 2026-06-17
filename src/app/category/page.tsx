import Link from 'next/link';
import { Filter } from 'lucide-react';

export default function CategoryPage() {
  const products = [
    { id: '1', title: 'Standard Matte Business Cards', price: '₹15.00', color: 'bg-purple-200' },
    { id: '2', title: 'Glossy Business Cards', price: '₹18.00', color: 'bg-blue-200' },
    { id: '3', title: 'Premium Textured Cards', price: '₹25.00', color: 'bg-gray-300' },
    { id: '4', title: 'Transparent PVC Cards', price: '₹40.00', color: 'bg-teal-100' },
    { id: '5', title: 'Foil Stamped Cards', price: '₹35.00', color: 'bg-yellow-100' },
    { id: '6', title: 'Square Business Cards', price: '₹20.00', color: 'bg-pink-200' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center"><Filter size={20} className="mr-2"/> Filters</h2>
          <button className="text-sm text-primary md:hidden">Apply</button>
        </div>
        
        <div className="space-y-6">
          {/* Paper Type */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800 border-b pb-2">Paper Type</h3>
            <div className="space-y-2 mt-3">
              {['Standard (300gsm)', 'Premium (350gsm)', 'Ultra Thick (400gsm)', 'Recycled', 'Plastic / PVC'].map((type) => (
                <label key={type} className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Finish */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800 border-b pb-2">Finish</h3>
            <div className="space-y-2 mt-3">
              {['Matte', 'Glossy', 'Soft Touch', 'Spot UV', 'Foil Stamping'].map((finish) => (
                <label key={finish} className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span>{finish}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size & Shape */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-800 border-b pb-2">Size & Shape</h3>
            <div className="space-y-2 mt-3">
              {['Standard (3.5" x 2")', 'Square (2.5" x 2.5")', 'Mini (2.75" x 1.1")'].map((size) => (
                <label key={size} className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span>{size}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Business Cards</h1>
          <div className="text-sm text-gray-500">
            Showing {products.length} products
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id}
              className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white block flex flex-col h-full"
            >
              <div className="relative h-56 bg-gray-50 flex items-center justify-center p-4">
                <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
                  Personalize it
                </div>
                <div className={`w-full h-full rounded-lg ${product.color} opacity-80 group-hover:scale-105 transition-transform duration-500`}></div>
              </div>
              
              <div className="p-4 flex flex-col flex-grow border-t border-gray-100">
                <h3 className="font-semibold text-gray-800 group-hover:text-primary transition-colors text-lg mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 flex-grow">Starting at {product.price} for 100</p>
                <button className="w-full bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white font-medium py-2 rounded-lg transition-colors">
                  Customize
                </button>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
