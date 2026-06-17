import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function BlogSection() {
  return (
    <section className="py-16 bg-gray-50 border-t">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">From the blog</h2>
            <p className="text-gray-600 mb-6">
              Discover the latest printing tips, design trends, and guides to make your brand stand out. We share our expertise so you can make informed decisions.
            </p>
            <Link href="#" className="inline-flex items-center text-primary font-semibold hover:text-purple-900 transition group">
              Read More <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Column */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Article 1 */}
            <Link href="#" className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100">
              <div className="h-48 bg-blue-100 relative overflow-hidden">
                 <div className="absolute inset-0 bg-blue-200 group-hover:scale-105 transition-transform duration-500"></div>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-primary mb-2 block uppercase tracking-wider">Design Guide</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">Choosing the right paper weight for your business cards</h3>
                <p className="text-gray-500 text-sm line-clamp-2">Learn about GSM, finishes, and what makes a card feel truly premium in the hands of your clients.</p>
              </div>
            </Link>

            {/* Article 2 */}
            <Link href="#" className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100">
              <div className="h-48 bg-green-100 relative overflow-hidden">
                 <div className="absolute inset-0 bg-green-200 group-hover:scale-105 transition-transform duration-500"></div>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-primary mb-2 block uppercase tracking-wider">Marketing Tips</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">How to use custom stickers for guerrilla marketing</h3>
                <p className="text-gray-500 text-sm line-clamp-2">Stickers are a low-cost, high-impact way to get your brand seen. Here are 5 creative ways to use them.</p>
              </div>
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}
