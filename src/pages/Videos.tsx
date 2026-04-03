import React from 'react';
import { motion } from 'motion/react';
import { Contact } from '../components/Contact';

const videos = [
  {
    id: 1,
    url: 'https://www.youtube.com/embed/8uMJ3udSFWQ',
    title: 'RuhaniSouq Short 1'
  },
  {
    id: 2,
    url: 'https://www.youtube.com/embed/XyL0XCtb-mg',
    title: 'RuhaniSouq Short 2'
  },
  {
    id: 3,
    url: 'https://www.youtube.com/embed/MlE_gocKF58',
    title: 'RuhaniSouq Short 3'
  },
  {
    id: 4,
    url: 'https://www.youtube.com/embed/Cv2onSs7kC8',
    title: 'RuhaniSouq Short 4'
  },
  {
    id: 5,
    url: 'https://www.youtube.com/embed/10bGSnWWAJQ',
    title: 'RuhaniSouq Short 5'
  }
];

export const Videos: React.FC = () => {
  return (
    <div className="bg-[#F4F7F2] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542838686-37ed7a9ef387?auto=format&fit=crop&q=80&w=2000"
            alt="Videos Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#0D4008]/40" />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-4xl sm:text-6xl md:text-[80px] lg:text-[100px] font-serif text-[#F4F7F2] tracking-tight leading-none text-center px-4"
        >
          Videos
        </motion.h1>
      </section>

      {/* Intro Text Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 text-center max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-[36px] md:text-[54px] font-serif text-[#0D4008] leading-tight"
        >
          Over 160,000 verified reviews on Amazon
          <br className="hidden md:block" />
          <span className="inline-block mt-2">— earned through our dedication to</span>
          <br className="hidden md:block" />
          <span className="inline-block mt-2">transparency and quality.</span>
        </motion.h2>
      </section>

      {/* Videos Grid */}
      <section className="px-4 sm:px-6 md:px-12 pb-16 md:pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden bg-[#0D4008] shadow-lg hover:shadow-2xl transition-shadow duration-500"
              style={{ aspectRatio: '9/16' }}
            >
              <iframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Contact Section */}
      <Contact />
    </div>
  );
};

export default Videos;
