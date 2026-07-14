import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    "Wide Selection of Quality Cars",
    "Transparent Pricing",
    "No Hidden Charges",
    "Verified Vehicle Documents",
    "Customer-Focused Service",
    "Affordable Finance Options",
    "Fast RC Transfer Process",
    "Trusted Local Dealer",
    "Professional Guidance",
    "After-Sales Support"
  ];

  const brands = [
    "Maruti Suzuki", "Hyundai", "Honda", "Tata", 
    "Mahindra", "Toyota", "Kia", "MG", 
    "Renault", "Nissan", "Volkswagen", "Skoda", "Ford"
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dense-section border border-slate-200 grid lg:grid-cols-2 gap-6">
        <div>
          <div className="card-title">Why Choose Us?</div>
          <div className="grid sm:grid-cols-2 gap-y-2 gap-x-4">
            {reasons.map((reason, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-600">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="card-title">Popular Car Brands</div>
          <p className="text-[11px] text-slate-500 mb-3">
            We deal in all major car brands to provide you with the best options available in the market.
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5">
            {brands.map((brand, idx) => (
              <span 
                key={idx}
                className="bg-slate-50 text-center py-1.5 px-1 rounded text-[10px] font-bold text-slate-700 border border-slate-200 truncate"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
