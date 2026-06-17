import Link from 'next/link';
import { MapPin, Smartphone } from 'lucide-react';

export function Promos() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Store Location Promo */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl overflow-hidden relative flex flex-col justify-center h-72 p-8 text-white group">
            <MapPin size={48} className="text-gray-500 absolute right-8 top-8 opacity-20 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4 z-10">Visit our<br/>Physical Stores</h3>
            <p className="mb-6 text-gray-300 max-w-[80%] z-10">Experience our paper quality firsthand. Walk in and talk to our design experts.</p>
            <Link href="/contact" className="inline-block border-2 border-white hover:bg-white hover:text-gray-900 font-semibold py-2 px-6 rounded-full transition w-max z-10">
              Find a Store
            </Link>
          </div>

          {/* App Download Promo */}
          <div className="bg-gradient-to-r from-purple-800 to-primary rounded-xl overflow-hidden relative flex flex-col justify-center h-72 p-8 text-white group">
            <Smartphone size={48} className="text-purple-400 absolute right-8 top-8 opacity-20 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4 z-10">Download the<br/>Yadav computer App</h3>
            <p className="mb-6 text-purple-200 max-w-[80%] z-10">Design on the go, track orders in real-time, and get exclusive app-only discounts.</p>
            <div className="flex gap-4 z-10">
              {/* App Store Badges Placeholders */}
              <button className="bg-black text-white flex items-center px-3 py-1.5 rounded-lg border border-gray-700 hover:border-gray-500 transition">
                <span className="text-xs text-left">Download on the <br/><span className="text-sm font-bold">App Store</span></span>
              </button>
              <button className="bg-black text-white flex items-center px-3 py-1.5 rounded-lg border border-gray-700 hover:border-gray-500 transition">
                <span className="text-xs text-left">GET IT ON <br/><span className="text-sm font-bold">Google Play</span></span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
