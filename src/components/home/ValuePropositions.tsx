import { Truck, ShieldCheck, ThumbsUp, Package } from 'lucide-react';

export function ValuePropositions() {
  const props = [
    { icon: Truck, title: "Fast Print & Delivery", text: "Get your orders printed and delivered within 48 hours." },
    { icon: ShieldCheck, title: "Secure Payment", text: "100% secure checkout with industry-standard encryption." },
    { icon: ThumbsUp, title: "100% Quality Guarantee", text: "Not satisfied? We'll reprint it for free or refund you." },
    { icon: Package, title: "Bulk Order Discounts", text: "Save up to 30% when you order in larger quantities." },
  ];

  return (
    <section className="py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {props.map((prop, index) => {
            const Icon = prop.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-primary mb-4">
                  <Icon size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{prop.title}</h3>
                <p className="text-sm text-gray-600">{prop.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
