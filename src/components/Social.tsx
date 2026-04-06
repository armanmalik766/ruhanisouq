import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Play, Star, ArrowRight, ChevronLeft, ChevronRight, Leaf } from 'lucide-react';
import talbina from '../talbina.webp';
import shampoo from '../shampoo.webp';
import soap from '../soap.webp';
import kalonji from '../kalonji.webp';

import { Gallery } from './Gallery';

const youtubeShorts = [
  { id: 1, url: 'https://www.youtube.com/embed/8uMJ3udSFWQ', title: 'RuhaniSouq Short 1' },
  { id: 2, url: 'https://www.youtube.com/embed/XyL0XCtb-mg', title: 'RuhaniSouq Short 2' },
  { id: 3, url: 'https://www.youtube.com/embed/MlE_gocKF58', title: 'RuhaniSouq Short 3' },
  { id: 4, url: 'https://www.youtube.com/embed/Cv2onSs7kC8', title: 'RuhaniSouq Short 4' },
  { id: 5, url: 'https://www.youtube.com/embed/10bGSnWWAJQ', title: 'RuhaniSouq Short 5' },
];

const testimonials = [
  {
    id: 1,
    product: "Ruhani Talbina",
    text: "Made from pure barley as described in the Sunnah. I drink it every morning — it soothes my stomach and keeps me energized. My whole family loves it!",
    author: "Ayesha N",
    rating: 4.9,
    reviewsCount: "15K+",
    image: talbina
  },
  {
    id: 2,
    product: "Ruhani Herbal Shampoo",
    text: "My hair feels thicker and shinier after just two weeks. The herbal ingredients are gentle on my scalp — no more itching or dryness. Truly a game changer!",
    author: "Sarah M",
    rating: 4.8,
    reviewsCount: "22K+",
    image: shampoo
  },
  {
    id: 3,
    product: "Ruhani Natural Soap",
    text: "Incredibly gentle yet effective. I switched from chemical soaps and the difference is night and day — no dryness, no irritation, just clean and nourished skin.",
    author: "Amina R",
    rating: 4.7,
    reviewsCount: "18K+",
    image: soap
  },
  {
    id: 4,
    product: "Ruhani Kalonji Oil",
    text: "The purest kalonji oil I've ever used. I take a spoonful with honey every morning. My immunity has improved and hair fall reduced dramatically!",
    author: "Farhan K",
    rating: 4.6,
    reviewsCount: "12K+",
    image: kalonji
  }
];

export const Social: React.FC = () => {
  const [videoIndex, setVideoIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const sectionRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDragging = useRef(false);

  // Responsive card sizes
  const [cardSize, setCardSize] = useState({ active: 380, inactive: 340, step: 400 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const gap = w < 768 ? 16 : 24; // gap-4 is 16px, gap-6 is 24px
      
      if (w < 480) {
        const active = w * 0.7;
        const inactive = w * 0.6;
        setCardSize({ active, inactive, step: inactive + gap });
      } else if (w < 768) {
        setCardSize({ active: 320, inactive: 280, step: 280 + gap });
      } else {
        setCardSize({ active: 380, inactive: 340, step: 340 + gap });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const nextVideo = () => setVideoIndex((prev) => (prev + 1) % youtubeShorts.length);
  const prevVideo = () => setVideoIndex((prev) => (prev - 1 + youtubeShorts.length) % youtubeShorts.length);

  const handleSwipeStart = (x: number) => { touchStartX.current = x; isDragging.current = true; };
  const handleSwipeEnd = (x: number) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    touchEndX.current = x;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) nextVideo();
    else if (diff < -50) prevVideo();
  };

  // Card-level touch handlers (only for inactive cards so active iframe stays interactive)
  const cardTouchHandlers = (isActive: boolean) => isActive ? {} : {
    onTouchStart: (e: React.TouchEvent) => handleSwipeStart(e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => handleSwipeEnd(e.changedTouches[0].clientX),
  };

  const nextTestimonial = () => setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={sectionRef} className="bg-[#E4F0E2] py-16 md:py-24 px-0 text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto text-center mb-10 md:mb-16 px-4 sm:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-serif mb-8 md:mb-12 max-w-4xl mx-auto leading-tight">
          See the difference for yourself — real stories, real results, real wellness.
        </h2>
      </div>

      {/* YouTube Shorts Carousel */}
      <div className="relative mb-16 md:mb-24 w-full">
        <div
          className="w-full overflow-hidden select-none"
        >
          <div
            className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out items-center w-max"
            style={{
              transform: `translateX(calc(50vw - ${(videoIndex + youtubeShorts.length) * cardSize.step + cardSize.active / 2}px))`,
            }}
          >
            {[...youtubeShorts, ...youtubeShorts, ...youtubeShorts].map((video, i) => {
              const realIndex = i % youtubeShorts.length;
              const isActive = (videoIndex + youtubeShorts.length) === i;
              return (
                <motion.div
                  key={`${video.id}-${i}`}
                  animate={{
                    scale: isActive ? 1 : 0.85,
                    opacity: isActive ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-shrink-0 rounded-[24px] md:rounded-[32px] overflow-hidden bg-[#0D4008] shadow-2xl cursor-pointer"
                  style={{
                    width: `${isActive ? cardSize.active : cardSize.inactive}px`,
                    aspectRatio: '9/16',
                  }}
                  onClick={() => !isActive && setVideoIndex(realIndex)}
                  {...cardTouchHandlers(isActive)}
                >
                  {Math.abs(i - (videoIndex + youtubeShorts.length)) <= 1 ? (
                    <iframe
                      src={video.url}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0"
                      style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0D4008] flex items-center justify-center">
                      <Play size={48} className="text-white/30" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Nav Arrows */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={prevVideo}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#0D4008]/10 flex items-center justify-center hover:bg-[#0D4008] hover:text-white transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {youtubeShorts.map((_, i) => (
              <button
                key={i}
                onClick={() => setVideoIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${videoIndex === i ? 'bg-[#0D4008] scale-125' : 'bg-[#0D4008]/20'}`}
              />
            ))}
          </div>
          <button
            onClick={nextVideo}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#0D4008]/10 flex items-center justify-center hover:bg-[#0D4008] hover:text-white transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <Gallery />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="mt-16 md:mt-32 max-w-7xl mx-auto relative group px-4 sm:px-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonialIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center"
          >
            <div className="relative h-[300px] sm:h-[400px] md:h-[600px] group">
              <img
                src={testimonials[testimonialIndex].image}
                alt={testimonials[testimonialIndex].product}
                loading="lazy"
                className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-4 md:space-y-5">
              <span className="text-[#4CAF50] text-lg md:text-xl font-sans font-medium block">{testimonials[testimonialIndex].product}</span>
              <div className="flex gap-1 text-[#00853E]">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={22} />)}
              </div>
              <p className="text-xl sm:text-2xl md:text-3xl font-serif leading-snug tracking-tight text-[#0D4008]">
                {testimonials[testimonialIndex].text}
              </p>
              <div className="pt-4 md:pt-5">
                <cite className="text-base md:text-lg font-medium not-italic block text-[#0D4008]/60 italic mb-3">{testimonials[testimonialIndex].author}</cite>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-base md:text-lg font-bold text-[#0D4008]">{testimonials[testimonialIndex].rating}</span>
                  <div className="flex gap-0.5 text-[#00853E]">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={14} />)}
                  </div>
                  <span className="text-sm opacity-50">({testimonials[testimonialIndex].reviewsCount} reviews)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Testimonial Nav Buttons */}
        <button onClick={prevTestimonial} className="absolute left-0 top-1/2 -translate-y-1/2 md:-translate-x-12 w-10 h-10 md:w-16 md:h-16 rounded-full bg-primary/5 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextTestimonial} className="absolute right-0 top-1/2 -translate-y-1/2 md:translate-x-12 w-10 h-10 md:w-16 md:h-16 rounded-full bg-primary/5 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all">
          <ChevronRight size={24} />
        </button>

        <div className="flex justify-center gap-2 mt-8 md:mt-12">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setTestimonialIndex(i)} className={`w-2 h-2 rounded-full transition-all ${testimonialIndex === i ? 'bg-primary w-4' : 'bg-primary/20'}`} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};
