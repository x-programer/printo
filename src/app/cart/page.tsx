import Link from 'next/link';
import { Trash2, ShieldCheck, ChevronLeft, Lock } from 'lucide-react';

export default function CartPage() {
  const cartItems = [
    {
      id: '1',
      title: 'Standard Matte Business Cards',
      options: 'Premium (350gsm), Matte Finish',
      quantity: 500,
      price: 45.00,
      image: 'bg-purple-200'
    },
    {
      id: '2',
      title: 'Corporate Lanyards',
      options: 'Blue, with standard clip',
      quantity: 50,
      price: 125.00,
      image: 'bg-blue-200'
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="bg-gray-50 py-12 min-h-[70vh]">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-start md:items-center gap-6">
                
                <div className={`w-24 h-24 rounded-lg flex-shrink-0 ${item.image}`}></div>
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                    <p className="font-bold text-gray-900">₹{item.price.toFixed(2)}</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{item.options}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 transition">-</button>
                      <input 
                        type="text" 
                        value={item.quantity} 
                        readOnly 
                        className="w-16 text-center py-1 border-x border-gray-300 text-sm font-medium focus:outline-none"
                      />
                      <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 transition">+</button>
                    </div>
                    
                    <button className="text-red-500 hover:text-red-700 transition flex items-center text-sm font-medium">
                      <Trash2 size={16} className="mr-1" /> Remove
                    </button>
                  </div>
                </div>

              </div>
            ))}

            <Link href="/category" className="inline-flex items-center text-primary font-medium hover:text-purple-800 transition mt-6">
              <ChevronLeft size={20} className="mr-1" /> Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-gray-600 mb-6 border-b border-gray-200 pb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="text-gray-900 font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="text-gray-900 font-medium">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end mb-8">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-3xl font-bold text-gray-900">₹{total.toFixed(2)}</span>
              </div>
              
              <button className="w-full bg-cta hover:bg-cta-hover text-white font-bold py-4 px-6 rounded-xl transition shadow-lg hover:shadow-xl mb-4 flex items-center justify-center">
                <Lock size={18} className="mr-2" /> Secure Checkout
              </button>
              
              <div className="flex items-center justify-center text-xs text-gray-500 gap-1 mt-4">
                <ShieldCheck size={16} className="text-green-600" />
                <span>Secure payment and 100% money-back guarantee.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
