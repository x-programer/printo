import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "Startup Founder",
      text: "The quality of these business cards is phenomenal. The colors are vibrant and the cardstock is thick and professional. Highly recommended!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Event Manager",
      text: "We ordered 500 custom lanyards and ID cards for our tech conference. They arrived 2 days early and looked absolutely perfect.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Bride-to-be",
      text: "My wedding invitations turned out beautifully. The 'personalize it' tool was so easy to use, and the final print exceeded my expectations.",
      rating: 5
    },
    {
      name: "David Smith",
      role: "Retail Owner",
      text: "I regularly print loyalty cards here. The pricing is unbeatable for the quality. Customer service is also top-notch when I need help.",
      rating: 4
    }
  ];

  return (
    <section className="py-16 bg-purple-50/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What our Customers Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-sm line-clamp-4">"{review.text}"</p>
              <div>
                <p className="font-bold text-gray-900">{review.name}</p>
                <p className="text-xs text-gray-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
