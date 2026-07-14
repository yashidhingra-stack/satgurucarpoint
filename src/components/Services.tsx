import { motion } from 'motion/react';
import { Car, RefreshCcw, Banknote, ShieldCheck, FileText, Activity } from 'lucide-react';

export default function Services() {
  const services = [
    { title: "Used Car Sales", description: "Choose from a wide range of certified pre-owned vehicles from leading brands.", icon: Car },
    { title: "Car Exchange", description: "Upgrade your existing vehicle by exchanging it for a newer model at the best value.", icon: RefreshCcw },
    { title: "Car Finance", description: "Easy finance options with quick approvals through leading financial institutions.", icon: Banknote },
    { title: "Insurance Assistance", description: "New insurance, renewals, and claim assistance under one roof.", icon: ShieldCheck },
    { title: "RC Transfer", description: "Complete documentation and ownership transfer handled professionally.", icon: FileText },
    { title: "Car Valuation", description: "Get the right market value for your existing vehicle.", icon: Activity }
  ];

  return (
    <section id="services" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dense-section border border-slate-200">
        <div className="card-title">Our Services</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-100 rounded"
            >
              <div className="bg-white p-2 rounded border border-slate-200 text-orange-500 shrink-0">
                <service.icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[12px] font-bold text-slate-900 leading-none mb-1">{service.title}</h4>
                <p className="text-[11px] text-slate-500 leading-snug">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
