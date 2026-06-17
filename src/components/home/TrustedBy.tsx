import Link from 'next/link';

export function TrustedBy() {
  return (
    <section className="py-16 bg-white border-t">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
          Trusted by over 500 Large Enterprises for Printing Needs
        </p>
        
        {/* Placeholder Corporate Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className="text-2xl font-black font-serif text-gray-400">
              LOGO<span className="text-gray-300">{num}</span>
            </div>
          ))}
        </div>

        <Link href="/contact" className="inline-block bg-cta hover:bg-cta-hover text-white font-semibold py-3 px-8 rounded-full transition shadow-md hover:shadow-lg">
          Get in Touch for Corporate Accounts
        </Link>
      </div>
    </section>
  );
}
