import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* 4 Vertical Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Locations */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="mr-2 text-primary" size={20} /> Locations
            </h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <p className="font-semibold text-gray-800">Downtown Branch</p>
                <p>123 Print Avenue, Suite 100</p>
                <p>New York, NY 10001</p>
              </li>
              <li className="pt-2">
                <p className="font-semibold text-gray-800">Midtown Kiosk</p>
                <p>456 Business Blvd, Floor 2</p>
                <p>New York, NY 10018</p>
              </li>
            </ul>
          </div>

          {/* Column 2: My Account */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">My Account</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-primary transition">Sign In / Register</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Track Order</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Order History</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Saved Designs</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Corporate Dashboard</Link></li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/category" className="hover:text-primary transition">Business Cards</Link></li>
              <li><Link href="/category" className="hover:text-primary transition">Corporate ID Cards</Link></li>
              <li><Link href="/category" className="hover:text-primary transition">Wedding Invitations</Link></li>
              <li><Link href="/category" className="hover:text-primary transition">Marketing Flyers</Link></li>
              <li><Link href="/category" className="hover:text-primary transition">Custom Stickers</Link></li>
            </ul>
          </div>

          {/* Column 4: Need Help */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Need Help?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/contact" className="hover:text-primary transition">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Design Services</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Paper Quality Guide</Link></li>
            </ul>
          </div>
        </div>

        {/* Below columns: Phone, Email, Social Media */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-b py-6 mb-6">
          <div className="flex items-center gap-6 mb-4 md:mb-0 text-gray-700">
            <div className="flex items-center gap-2">
              <Phone className="text-primary" size={20} />
              <span className="font-semibold">+1 (800) 555-PRINT</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-primary" size={20} />
              <span className="font-semibold">hello@yadavcomputer.com</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">Follow us:</span>
            <Link href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs font-bold">
              FB
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs font-bold">
              TW
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs font-bold">
              IG
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs font-bold">
              IN
            </Link>
          </div>
        </div>

        {/* Bottom-most edge: Payment methods & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Yadav computer. All rights reserved.</p>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <span className="font-medium mr-2">Secure Payments:</span>
            {/* Payment Icons (Placeholders using simple CSS shapes for now) */}
            <div className="px-3 py-1 bg-blue-900 text-white font-bold italic text-xs rounded">VISA</div>
            <div className="px-3 py-1 bg-red-600 text-white font-bold italic text-xs rounded flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full opacity-80 -mr-1"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full opacity-80"></div>
            </div>
            <div className="px-3 py-1 bg-green-600 text-white font-bold text-xs rounded">UPI</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
