import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="mb-12">
      {/* Top half: Two side-by-side rectangular banner cards */}
      <div className="container mx-auto px-4 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Left Banner */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl overflow-hidden relative flex items-center h-64 p-8 group">
            <div className="z-10 max-w-[60%]">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">Premium<br/>Business Cards</h2>
              <p className="text-gray-600 mb-6">Make a lasting first impression.</p>
              <Link href="/category" className="inline-block bg-cta hover:bg-cta-hover text-white font-semibold py-2 px-6 rounded-full transition shadow-md hover:shadow-lg">
                Shop Now
              </Link>
            </div>
            {/* Placeholder for image */}
            <div className="absolute right-0 top-0 h-full w-1/2 bg-gray-300 group-hover:scale-105 transition-transform duration-500 origin-right">
               {/* Use standard img tag as a placeholder if no actual image src is available, or a colored div */}
               <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500 text-sm">Image Placeholder</div>
            </div>
          </div>

          {/* Right Banner */}
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl overflow-hidden relative flex items-center h-64 p-8 group">
            <div className="z-10 max-w-[60%]">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">Corporate ID<br/>& Lanyards</h2>
              <p className="text-gray-600 mb-6">Professional identity solutions.</p>
              <Link href="/category" className="inline-block bg-cta hover:bg-cta-hover text-white font-semibold py-2 px-6 rounded-full transition shadow-md hover:shadow-lg">
                Shop Now
              </Link>
            </div>
             {/* Placeholder for image */}
             <div className="absolute right-0 top-0 h-full w-1/2 bg-purple-200 group-hover:scale-105 transition-transform duration-500 origin-right">
               <div className="w-full h-full bg-purple-200 flex items-center justify-center text-purple-400 text-sm">Image Placeholder</div>
            </div>
          </div>
        </div>

        {/* Bottom half: One full-width banner image */}
        <div className="w-full h-80 rounded-xl overflow-hidden relative flex items-center justify-center bg-gray-900 group">
          {/* Background image placeholder */}
          <div className="absolute inset-0 bg-slate-800 opacity-60 group-hover:scale-105 transition-transform duration-700"></div>
          
          <div className="relative z-10 text-center text-white px-4">
            <span className="text-cta font-bold tracking-wider uppercase text-sm mb-2 block">Special Campaign</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Personalized Wedding Invitations</h2>
            <p className="text-xl md:text-2xl mb-8 font-light">Make your big day truly special and memorable.</p>
            <Link href="/category" className="inline-block bg-cta hover:bg-cta-hover text-white font-semibold py-3 px-8 rounded-full text-lg transition shadow-lg hover:shadow-xl">
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
