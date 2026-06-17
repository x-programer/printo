'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Upload, ChevronRight, Check, ShieldCheck } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [quantity, setQuantity] = useState('100');
  const [paper, setPaper] = useState('standard');
  const [finish, setFinish] = useState('matte');
  
  // Dummy pricing calculator logic
  const basePrice = paper === 'premium' ? 25 : paper === 'plastic' ? 40 : 15;
  const finishMultiplier = finish === 'glossy' ? 1.2 : finish === 'foil' ? 1.5 : 1.0;
  const quantityNum = parseInt(quantity);
  const total = ((basePrice * finishMultiplier) / 100) * quantityNum;

  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={16} className="mx-2" />
          <Link href="/category" className="hover:text-primary">Business Cards</Link>
          <ChevronRight size={16} className="mx-2" />
          <span className="text-gray-900 font-medium">Standard Matte Business Cards</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left: Image Gallery */}
            <div className="w-full lg:w-1/2 p-8 lg:border-r border-gray-200">
              <div className="aspect-video bg-purple-100 rounded-xl mb-4 relative overflow-hidden group">
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
                  Personalize it
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-purple-300 font-bold text-2xl">Product Image 1</span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-24 h-16 bg-purple-200 rounded-lg border-2 border-primary cursor-pointer flex items-center justify-center"><span className="text-xs text-purple-400">Thumb 1</span></div>
                <div className="w-24 h-16 bg-blue-100 rounded-lg border-2 border-transparent hover:border-gray-300 cursor-pointer flex items-center justify-center"><span className="text-xs text-blue-300">Thumb 2</span></div>
                <div className="w-24 h-16 bg-gray-200 rounded-lg border-2 border-transparent hover:border-gray-300 cursor-pointer flex items-center justify-center"><span className="text-xs text-gray-400">Thumb 3</span></div>
              </div>
            </div>

            {/* Right: Configuration & Pricing */}
            <div className="w-full lg:w-1/2 p-8 flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Standard Matte Business Cards</h1>
              <p className="text-gray-500 mb-6">Make a lasting impression with our high-quality, professional business cards.</p>
              
              <div className="flex items-center gap-2 mb-6 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg w-max">
                <ShieldCheck size={18} />
                <span>100% Quality Guarantee</span>
              </div>

              {/* Selectors */}
              <div className="space-y-6 flex-grow">
                {/* Paper Quality */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Paper Quality</label>
                  <select 
                    value={paper} 
                    onChange={(e) => setPaper(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="standard">Standard (300gsm) - Included</option>
                    <option value="premium">Premium (350gsm) - +₹10</option>
                    <option value="plastic">Transparent PVC - +₹25</option>
                  </select>
                </div>

                {/* Finish */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Finish</label>
                  <select 
                    value={finish} 
                    onChange={(e) => setFinish(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="matte">Matte - Included</option>
                    <option value="glossy">Glossy - +20%</option>
                    <option value="foil">Foil Stamped - +50%</option>
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Quantity</label>
                  <select 
                    value={quantity} 
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="100">100 cards</option>
                    <option value="250">250 cards (Save 10%)</option>
                    <option value="500">500 cards (Save 20%)</option>
                    <option value="1000">1000 cards (Save 30%)</option>
                  </select>
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-gray-600">Total Price:</span>
                  <span className="text-4xl font-bold text-gray-900">₹{total.toFixed(2)}</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center justify-center bg-white border-2 border-primary text-primary hover:bg-primary/5 font-bold py-4 px-6 rounded-xl transition w-full">
                    <Upload size={20} className="mr-2" /> Upload Design
                  </button>
                  <Link href="/cart" className="flex items-center justify-center bg-cta hover:bg-cta-hover text-white font-bold py-4 px-6 rounded-xl transition shadow-lg hover:shadow-xl w-full">
                    Add to Cart
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
