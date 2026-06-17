import Link from 'next/link';

export function BusinessNeeds() {
  const needs = [
    { name: "Startups", color: "bg-blue-100", text: "text-blue-800" },
    { name: "Retail Shops", color: "bg-green-100", text: "text-green-800" },
    { name: "Corporate Offices", color: "bg-gray-200", text: "text-gray-800" },
    { name: "Event Management", color: "bg-purple-100", text: "text-purple-800" },
    { name: "Healthcare", color: "bg-teal-100", text: "text-teal-800" },
    { name: "Education", color: "bg-yellow-100", text: "text-yellow-800" },
    { name: "Real Estate", color: "bg-red-100", text: "text-red-800" },
    { name: "Restaurants", color: "bg-orange-100", text: "text-orange-800" },
  ];

  return (
    <section className="py-12 bg-gray-50 border-y">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Shop by Business Needs</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {needs.map((need, index) => (
            <Link 
              href="/category" 
              key={index}
              className="group relative h-40 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow flex items-end p-4 border"
            >
              {/* Image Placeholder */}
              <div className={`absolute inset-0 ${need.color} opacity-40 group-hover:scale-105 transition-transform duration-500`}></div>
              
              <div className="relative z-10 w-full">
                <div className="bg-white/90 backdrop-blur-sm py-2 px-4 rounded-lg font-semibold text-center shadow-sm">
                  <span className={need.text}>{need.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
