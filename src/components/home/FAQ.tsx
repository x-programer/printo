'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is the minimum order quantity for business cards?",
      answer: "The minimum order quantity for standard business cards is 100. However, for premium materials like metal or thick plastic, the minimum order is 50."
    },
    {
      question: "Do you provide design services?",
      answer: "Yes! We have an in-house team of professional designers who can help create custom designs for an additional fee. Alternatively, you can use our free online design tool."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. We also offer expedited 2-day shipping and overnight delivery for urgent orders."
    },
    {
      question: "Can I request a sample pack before placing a large order?",
      answer: "Absolutely. We offer a free sample pack containing our various paper stocks, finishes, and card types so you can feel the quality before committing."
    },
    {
      question: "What file formats do you accept for custom designs?",
      answer: "We accept high-resolution (300 DPI) PDF, AI, PSD, EPS, JPG, and PNG files. We highly recommend vector formats like PDF or AI for the best print quality."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 100% satisfaction guarantee. If your order contains printing errors or arrives damaged, we will reprint it for free or provide a full refund."
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions (FAQs)</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 py-4">
              <button 
                className="w-full flex justify-between items-center text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                )}
              </button>
              
              <div 
                className={`mt-2 text-sm text-gray-600 transition-all duration-300 overflow-hidden ${
                  openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="pb-2">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
