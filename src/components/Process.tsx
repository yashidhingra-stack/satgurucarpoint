import { motion } from 'motion/react';

export default function Process() {
  const steps = [
    { num: "1", title: "Browse Cars", description: "Explore our latest collection of quality pre-owned vehicles." },
    { num: "2", title: "Schedule a Visit", description: "Visit our showroom and inspect the vehicle." },
    { num: "3", title: "Test Drive", description: "Experience the car before making your decision." },
    { num: "4", title: "Easy Documentation", description: "We handle all paperwork efficiently." },
    { num: "5", title: "Drive Home", description: "Complete the formalities and enjoy your new car." }
  ];

  return (
    <section id="process" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dense-section border border-slate-200">
        <div className="card-title">Purchase Process</div>
        <div className="flex flex-col gap-2 mt-4">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -5 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-1"
            >
              <div className="absolute left-0 top-0 w-5 h-5 bg-slate-900 text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                {step.num}
              </div>
              <div className="text-[12px] leading-snug pt-0.5">
                <strong className="text-slate-900 mr-1">{step.title}:</strong>
                <span className="text-slate-600">{step.description}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
