import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, ShieldCheck, Search, FlaskConical, CheckCircle2 } from 'lucide-react';
import talbina from '../talbina.webp';
const icons = [
  { icon: <Leaf size={32} />, label: "Plant-based ingredients" },
  { icon: <ShieldCheck size={32} />, label: "Gluten-free" },
  { icon: <Search size={32} />, label: "Formulated without unnecessary additives" },
  { icon: <FlaskConical size={32} />, label: "Dairy-free" },
  { icon: <CheckCircle2 size={32} />, label: "Non-GMO" },
];

const featureList = [
  {
    title: "Tested For Heavy Metals",
    description: "We dedicate extensive time and resources to verifying ingredient safety. Every batch is tested for purity and quality, including screenings for heavy metals, solvent residues, and pesticides.",
    icon: <ShieldCheck />,
  },
  {
    title: "Supplier Audit",
    description: "All our ingredients are purchased from suppliers that undergo a thorough audit process to confirm they meet our high standards.",
    icon: <Search />,
  },
  {
    title: "Manufacturing Process",
    description: "Each stage of production is carefully monitored, and every bottle is approved for release only after meeting our strict internal quality standards.",
    icon: <FlaskConical />,
  },
  {
    title: "Third Party Tested",
    description: "Independent laboratories test our finished products for purity and potency, verifying that every ingredient is safe, pure, and accurately represented on our labels. Several formulas also carry USDA Organic certification.",
    icon: <CheckCircle2 />,
  },
];

export const Features: React.FC = () => {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} className="bg-white py-16 md:py-32 px-4 sm:px-6 md:px-12 text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col h-full"
          >
            <div className="space-y-6 md:space-y-8 mb-12 md:mb-20">
              <span className="text-[#4CAF50] text-2xl font-sans font-medium block">Why ruhanisouq</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-[92px] font-serif leading-[0.85] tracking-[-0.03em] text-[#0D4008]">
                From pure Talbina to natural wellness essentials, every product is crafted with authentic ingredients you can trust.
              </h2>
            </div>

            <div className="mt-auto relative group overflow-hidden rounded-3xl">
              <img
                src={talbina}
                alt="Probiotic Supplement"
                loading="lazy"
                className="w-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="space-y-0">
            {featureList.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`flex gap-4 sm:gap-8 py-8 md:py-12 ${index !== featureList.length - 1 ? 'border-b border-gray-100' : ''} group`}
              >
                <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center text-[#4CAF50]">
                  {React.cloneElement(feature.icon as React.ReactElement, { size: 48, strokeWidth: 1 })}
                </div>
                <div className="space-y-4 pt-2">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#0D4008]">{feature.title}</h3>
                  <p className="text-sm sm:text-base md:text-lg font-sans text-gray-500 leading-relaxed max-w-lg">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
