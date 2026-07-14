import { motion } from 'motion/react';
import { Target, Users, ThumbsUp } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "1000+" },
    { icon: Target, label: "Thoroughly Inspected", value: "100%" },
    { icon: ThumbsUp, label: "Trusted Deals", value: "100%" },
  ];

  return (
    <section id="about" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dense-section border border-slate-200 grid md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-3 text-[12px] text-slate-600 flex flex-col justify-center"
        >
          <div className="card-title">Welcome to Satguru Car Point</div>
          <p className="leading-relaxed">
            Satguru Car Point is one of Mohali's trusted destinations for quality used cars. We are committed to helping customers find reliable vehicles that fit their budget and lifestyle.
          </p>
          <p className="leading-relaxed">
            Our experienced team ensures that every car is thoroughly inspected before being offered for sale. We believe in honest dealing, transparent pricing, and long-term customer relationships.
          </p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="aspect-video bg-slate-100 rounded overflow-hidden border border-slate-200">
              <img src="/sc.jpeg" alt="Satguru Car Point Signboard" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80'; }} />
            </div>
            <div className="aspect-video bg-slate-100 rounded overflow-hidden border border-slate-200">
              <img src="/sc2.jpeg" alt="Satguru Car Point Office" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=80'; }} />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-2"
        >
          <div className="bg-slate-50 p-3 border border-slate-100 col-span-2 rounded">
            <div className="text-[11px] font-bold text-slate-900 mb-1 uppercase tracking-wide">Our Mission</div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              To provide reliable vehicles, honest advice, and exceptional service to ensure complete peace of mind with every purchase. Every customer is treated like family.
            </p>
          </div>
          
          {stats.map((stat, idx) => (
            <div key={idx} className={`bg-slate-50 p-3 border border-slate-100 flex flex-col justify-center rounded ${idx === 2 ? 'col-span-2 flex-row items-center justify-start gap-4' : ''}`}>
              <div className="text-lg font-bold text-slate-900 leading-none mb-1">{stat.value}</div>
              <div className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
