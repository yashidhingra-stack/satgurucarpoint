import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const features = [
    "Certified Used Cars",
    "Best Market Prices",
    "Finance Assistance",
    "RC Transfer Support",
    "Insurance Assistance",
    "Customer Satisfaction Guaranteed"
  ];

  return (
    <div id="home" className="pt-20">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-xl"
          >
            <h1 className="text-3xl md:text-[32px] font-extrabold leading-tight mb-3">
              Buy Your Dream Car <br/>With <span className="text-orange-500">Confidence</span>
            </h1>
            
            <p className="text-[12px] text-slate-300 max-w-[400px] leading-relaxed mb-6">
              At Satguru Car Point, we specialize in providing premium quality pre-owned cars at competitive prices. Every vehicle is carefully inspected to ensure reliability, performance, and customer satisfaction.
            </p>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                  <span className="text-slate-200 text-[11px] font-medium">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="flex gap-3">
              <a 
                href="#contact"
                className="bg-orange-500 text-white px-5 py-2 rounded text-[12px] font-bold hover:bg-orange-600 transition-colors"
              >
                Call Now
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="grid grid-cols-2 gap-x-8 gap-y-6 md:border-l border-white/20 md:pl-8 w-full md:w-auto"
          >
            <div>
              <div className="text-orange-500 font-extrabold text-2xl leading-none mb-1">100%</div>
              <div className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">Certified Cars</div>
            </div>
            <div>
              <div className="text-orange-500 font-extrabold text-2xl leading-none mb-1">Fast</div>
              <div className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">RC Transfer</div>
            </div>
            <div>
              <div className="text-orange-500 font-extrabold text-2xl leading-none mb-1">Easy</div>
              <div className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">Finance</div>
            </div>
            <div>
              <div className="text-orange-500 font-extrabold text-2xl leading-none mb-1">Best</div>
              <div className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">Market Price</div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
