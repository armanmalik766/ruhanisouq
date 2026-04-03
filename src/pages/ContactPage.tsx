import React from 'react';
import { motion } from 'motion/react';
import { Contact } from '../components/Contact';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-[#F4F7F2]">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/leaves-contact/1920/1080" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-4xl sm:text-6xl md:text-[80px] lg:text-[100px] font-serif text-white tracking-tight leading-none text-center px-4"
        >
          Contact Us Today
        </motion.h1>
      </section>

      {/* Intro Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 text-center max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-[56px] font-serif text-[#0D4008] mb-6 md:mb-8"
        >
          We're here to help!
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-[#8BA870] leading-relaxed"
        >
          For any inquiries, or feedback regarding our range of supplements, please don't hesitate to get in touch. Our dedicated team is committed to providing you with the best possible service. Reach out via email or our website contact form, and let us assist you.
        </motion.p>
      </section>

      {/* Main Contact Section */}
      <Contact />
    </div>
  );
};

export default ContactPage;
