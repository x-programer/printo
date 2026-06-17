'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  price: string;
  color: string;
}

interface CategoryLayoutProps {
  title: string;
  products: Product[];
}

export function CategoryLayout({ title, products }: CategoryLayoutProps) {
  const [openFilter, setOpenFilter] = useState<string | null>('Paper Quality');

  const filters = [
    {
      name: 'Paper Quality',
      options: ['Standard (300gsm)', 'Premium (350gsm)', 'Ultra Thick (400gsm)', 'Recycled', 'Plastic / PVC']
    },
    {
      name: 'Finish',
      options: ['Matte', 'Glossy', 'Soft Touch', 'Spot UV', 'Foil Stamping']
    },
    {
      name: 'Size',
      options: ['Standard (3.5" x 2")', 'Square (2.5" x 2.5")', 'Mini (2.75" x 1.1")']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Slim Top Banner - Digital Zen aesthetic */}
      <div className="w-full bg-gray-50 border-b border-gray-100 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-light text-gray-900 tracking-tight">{title}</h1>
          <p className="text-gray-500 mt-2 text-sm max-w-2xl">
            Minimalist, premium quality materials designed to elevate your brand identity.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        {/* Left Sidebar - Accordion Style Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-gray-900 flex items-center">
              <Filter size={16} className="mr-2"/> Refine
            </h2>
            <button className="text-xs text-primary font-medium hover:underline md:hidden">Apply</button>
          </div>
          
          <div className="space-y-2">
            {filters.map((filter) => (
              <div key={filter.name} className="border-b border-gray-100 pb-4 mb-4">
                <button 
                  onClick={() => setOpenFilter(openFilter === filter.name ? null : filter.name)}
                  className="w-full flex justify-between items-center text-left focus:outline-none"
                >
                  <span className="font-medium text-gray-800 text-sm">{filter.name}</span>
                  {openFilter === filter.name ? (
                    <ChevronUp className="text-gray-400" size={16} />
                  ) : (
                    <ChevronDown className="text-gray-400" size={16} />
                  )}
                </button>
                
                <div 
                  className={`mt-4 space-y-3 overflow-hidden transition-all duration-300 ${
                    openFilter === filter.name ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {filter.options.map((option) => (
                    <label key={option} className="flex items-center space-x-3 text-sm text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">
                      <input type="checkbox" className="rounded border-gray-300 text-gray-900 focus:ring-gray-900" />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content - Minimalist Product Grid */}
        <main className="flex-1">
          <div className="flex justify-end items-center mb-8">
            <div className="text-xs text-gray-400 uppercase tracking-widest">
              {products.length} Products
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link 
                href={`/product/${product.id}`} 
                key={product.id}
                className="group flex flex-col h-full"
              >
                {/* Minimalist Image Container */}
                <div className="relative aspect-[4/5] bg-gray-50 rounded-lg overflow-hidden mb-4 border border-gray-100">
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-sm z-10">
                    Personalize
                  </div>
                  <div className={`w-full h-full ${product.color} opacity-60 group-hover:opacity-80 transition-opacity duration-500`}></div>
                </div>
                
                {/* Minimalist Text Layout */}
                <div className="flex flex-col flex-grow">
                  <h3 className="font-medium text-gray-900 text-sm mb-1 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-auto font-light">From ₹{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
