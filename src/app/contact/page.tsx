import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Hero Section for Contact */}
      <div className="bg-primary py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-purple-200 max-w-2xl mx-auto text-lg">We'd love to hear from you. Whether you have a question about pricing, need design help, or want to discuss a bulk corporate order.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Information & Map */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-primary mr-4 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Our Main Shop</h3>
                  <p className="text-gray-600">123 Print Avenue, Suite 100<br/>New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-primary mr-4 flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Phone Support</h3>
                  <p className="text-gray-600">+1 (800) 555-PRINT</p>
                  <p className="text-sm text-gray-500 mt-1">Mon-Fri from 8am to 8pm EST</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-primary mr-4 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">support@yadavcomputer.com</p>
                  <p className="text-gray-600">corporate@yadavcomputer.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-primary mr-4 flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Store Hours</h3>
                  <p className="text-gray-600">Mon-Fri: 9:00 AM - 7:00 PM<br/>Sat: 10:00 AM - 4:00 PM<br/>Sun: Closed</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Button */}
            <a href="#" className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-xl transition shadow-md hover:shadow-lg w-full mb-8">
               Chat with us on WhatsApp
            </a>

            {/* Placeholder Map */}
            <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center border border-gray-300">
               <span className="text-gray-500 font-medium flex items-center"><MapPin className="mr-2" /> Interactive Map Placeholder</span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">First Name</label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Last Name</label>
                  <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Subject</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-600">
                  <option>General Inquiry</option>
                  <option>Order Status</option>
                  <option>Design Help</option>
                  <option>Corporate Bulk Order</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Message</label>
                <textarea rows={5} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="button" className="w-full bg-cta hover:bg-cta-hover text-white font-bold py-4 px-6 rounded-xl transition shadow-lg hover:shadow-xl flex items-center justify-center">
                <Send size={18} className="mr-2" /> Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
