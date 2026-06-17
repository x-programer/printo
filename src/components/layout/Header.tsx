import Link from 'next/link';
import { Search, User, ShoppingCart, Menu } from 'lucide-react';

export function Header() {
  const navLinks = [
    { name: 'Business Cards', href: '/business-cards' },
    { name: 'ID Cards', href: '/id-cards' },
    { name: 'Wedding Invitations', href: '/wedding-invitations' },
    { name: 'Greeting Cards', href: '/greeting-cards' },
    { name: 'Corporate Gifting', href: '/corporate-gifting' },
    { name: 'Custom Stickers', href: '/custom-stickers' },
    { name: 'Marketing Materials', href: '/marketing-materials' },
  ];

  return (
    <header className="w-full bg-white shadow-sm border-b">
      {/* Top thin bar */}
      <div className="bg-primary text-white text-xs py-1.5">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gray-200 transition">Track Order</Link>
            <Link href="#" className="hover:text-gray-200 transition">Corporate Pricing</Link>
          </div>
          <div>
            <Link href="/contact" className="hover:text-gray-200 transition">Contact Shop</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary tracking-tight">
          Yadav <span className="text-cta">computer</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 w-full max-w-2xl mx-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search for business cards, ID cards..." 
              className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-600">
          <Link href="#" className="flex flex-col items-center hover:text-primary transition group">
            <User size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-xs mt-1 font-medium">Account</span>
          </Link>
          <Link href="/cart" className="flex flex-col items-center hover:text-primary transition group relative">
            <div className="relative">
              <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
              <span className="absolute -top-2 -right-2 bg-cta text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">2</span>
            </div>
            <span className="text-xs mt-1 font-medium">Cart</span>
          </Link>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="border-t hidden md:block">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between py-3">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
      
      {/* Mobile Nav Toggle (visible only on small screens) */}
      <div className="md:hidden border-t py-2 px-4 flex items-center justify-center text-primary font-medium">
        <Menu size={20} className="mr-2" />
        <span>Browse Categories</span>
      </div>
    </header>
  );
}
