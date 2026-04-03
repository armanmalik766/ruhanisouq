import React, { useRef, useLayoutEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import talbinaImg from '../talbina.webp';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Scroll animations for the text and background
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const target = document.querySelector('#product-target-talbina') as HTMLElement;
      if (!target || !bottleRef.current) return;

      // Initial entrance animation with GSAP to avoid conflicts with Framer Motion
      gsap.fromTo(bottleRef.current,
        { opacity: 0, x: -100, rotate: -15 },
        { opacity: 1, x: 0, duration: 1.2, ease: "power2.out" }
      );

      // Ensure the bottle is behind the header during scroll
      gsap.set(bottleRef.current, { zIndex: 10, willChange: "transform, opacity" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          endTrigger: "#product-target-talbina",
          end: "center center",
          scrub: 2,
          invalidateOnRefresh: true,
        }
      });

      // Refresh ScrollTrigger after a short delay to ensure all elements are positioned correctly
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 1000);

      tl.to(bottleRef.current, {
        x: () => {
          const targetRect = target.getBoundingClientRect();
          const bottle = bottleRef.current!;
          const currentX = gsap.getProperty(bottle, "x") as number;
          const bottleRect = bottle.getBoundingClientRect();
          // Calculate absolute document X
          const targetX = targetRect.left + targetRect.width / 2 + window.scrollX;
          const bottleBaseX = bottleRect.left - currentX + bottleRect.width / 2 + window.scrollX;
          return targetX - bottleBaseX;
        },
        y: () => {
          const targetRect = target.getBoundingClientRect();
          const bottle = bottleRef.current!;
          const currentY = gsap.getProperty(bottle, "y") as number;
          const bottleRect = bottle.getBoundingClientRect();
          // Calculate absolute document Y
          const targetY = targetRect.top + targetRect.height / 2 + window.scrollY;
          const bottleBaseY = bottleRect.top - currentY + bottleRect.height / 2 + window.scrollY;
          // No more magic number offset needed due to synchronized triggers
          return targetY - bottleBaseY;
        },
        scale: 0.5,
        rotate: 0,
        ease: "none", // Linear ease for scrub animations is often better
        onUpdate: function () {
          const progress = this.progress();
          // Swap visibility slightly earlier (95% progress) to avoid overlapping issues at the end of the scroll
          if (progress > 0.95) {
            target.style.opacity = "1";
            if (bottleRef.current) bottleRef.current.style.opacity = "0";
          } else {
            target.style.opacity = "0";
            if (bottleRef.current) bottleRef.current.style.opacity = "1";
          }
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center bg-[#0D4008] px-4 md:px-8 py-20 md:py-24">
      {/* Background leaf pattern with water drops */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000"
          alt="Leaves background"
          className="w-full h-full object-cover opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </motion.div>

      {/* Inner Hero Card */}
      <div className="max-w-6xl w-full mx-auto relative z-50 px-4">
        <div className="bg-[#2D4A2E]/90 backdrop-blur-md rounded-[24px] sm:rounded-[40px] md:rounded-[48px] p-5 sm:p-8 md:p-12 lg:p-16 relative border border-white/5 shadow-2xl overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              ref={bottleRef}
              className="flex justify-center lg:justify-start relative z-20"
            >
              <div className="relative group w-full flex justify-center lg:justify-start lg:-ml-12 lg:-my-32 -my-4 sm:-my-8">
                <div className="absolute -inset-4 md:-inset-20 bg-white/5 rounded-full blur-[80px] md:blur-[120px] group-hover:bg-white/10 transition-all"></div>
                <img
                  src={talbinaImg}
                  alt="Ruhani Talbina"
                  className="relative w-full max-w-[320px] md:max-w-[400px] lg:max-w-[500px] xl:max-w-[580px] drop-shadow-[0_45px_70px_rgba(0,0,0,0.6)] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <motion.div
              style={{ y: textY, opacity: textOpacity }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="text-white flex flex-col items-center lg:items-start text-center lg:text-left relative z-10 lg:pl-10 xl:pl-20"
            >
              <h1 className="text-3xl sm:text-4xl md:text-[64px] lg:text-[76px] font-serif leading-[1.05] mb-4 md:mb-6 tracking-tight text-white">
                Prophetic Nutrition<br />
                Ruhani Talbina
              </h1>
              <p className="text-sm sm:text-lg md:text-[22px] font-sans font-normal mb-6 md:mb-10 max-w-xl text-white/90 leading-snug">
                Inspired by the Sunnah, made with<br className="hidden md:block" /> barley, saffron & wholesome natural ingredients
              </p>
              <Link to="/shop" className="bg-[#F4F7F2] text-[#0D4008] px-8 sm:px-12 py-3 sm:py-4 text-base sm:text-lg font-medium flex items-center justify-center gap-3 hover:bg-white transition-all group rounded-none min-w-0 sm:min-w-[240px] w-fit">
                Shop Now <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
