import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQAndTestimonials() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: "Are all cars inspected?", a: "Yes. Every vehicle undergoes a detailed inspection before sale." },
    { q: "Do you provide finance?", a: "Yes, we assist customers in arranging vehicle finance." },
    { q: "Can I exchange my old car?", a: "Absolutely. We offer fair exchange values." },
    { q: "Do you help with RC transfer?", a: "Yes, complete RC transfer support is available." },
    { q: "Can I book a test drive?", a: "Yes. Contact us to schedule your preferred time." }
  ];

  const testimonials = [
    { text: "Excellent experience! The staff was professional and the entire buying process was smooth.", rating: 5, author: "Rajesh Kumar" },
    { text: "Found my dream car at the best price. Highly recommended to anyone looking for a used car in Mohali.", rating: 5, author: "Amit Singh" },
    { text: "Transparent dealing and great customer service. They helped me with everything from finance to RC transfer.", rating: 5, author: "Priya Sharma" }
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-4">
        
        {/* Testimonials Section */}
        <div className="dense-section border border-slate-200">
          <div className="card-title">Customer Voice</div>
          <div className="space-y-3">
            {testimonials.map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-3 rounded border border-slate-100"
              >
                <div className="text-orange-500 tracking-[2px] text-[10px] mb-1">★★★★★</div>
                <p className="text-slate-700 text-[11px] italic leading-relaxed mb-2">
                  "{testimonial.text}"
                </p>
                <div className="text-[10px] font-bold uppercase text-slate-500">— {testimonial.author}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="dense-section border border-slate-200">
          <div className="card-title">Frequently Asked</div>
          <div className="space-y-1.5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 rounded text-[11px]">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-3 py-2 flex items-center justify-between text-left font-bold text-slate-900"
                >
                  {faq.q}
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-3 pb-2 text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
