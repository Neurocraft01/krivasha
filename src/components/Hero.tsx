'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { useData } from '@/context/DataContext';

const Hero = () => {
  const { heroContent } = useData();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative w-full min-h-[90vh] bg-cream-white overflow-hidden flex items-center">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-soft-gold/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-deep-charcoal/5 blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center pt-20 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="block text-soft-gold font-medium tracking-[0.2em] mb-4 uppercase text-sm">
              Est. {heroContent.estYear}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-medium text-deep-charcoal leading-[0.9] mb-8">
              {heroContent.title.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? "italic font-light text-gray-400 block" : ""}>
                    {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gray-600 max-w-md mb-10 leading-relaxed font-light">
              {heroContent.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/shop" className="group relative px-8 py-4 bg-deep-charcoal text-white overflow-hidden">
                <span className="relative z-10 font-medium tracking-widest text-sm uppercase group-hover:text-deep-charcoal transition-colors duration-300">
                  Start Gifting
                </span>
                <div className="absolute inset-0 bg-soft-gold transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
              <Link href="/about" className="group flex items-center gap-2 px-4 py-4 text-deep-charcoal">
                <span className="font-medium tracking-widest text-sm uppercase border-b border-transparent group-hover:border-deep-charcoal transition-all">
                  Our Story
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Image Composition */}
        <div className="lg:col-span-5 relative h-[60vh] lg:h-[80vh] w-full">
          {/* Main Image */}
          <motion.div 
            style={{ y }}
            className="absolute top-10 right-0 w-[85%] h-[80%] z-10"
          >
            <div className="relative w-full h-full overflow-hidden">
              <Image 
                src={heroContent.mainImage} 
                alt="Luxury Gifting" 
                fill
                className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
                priority
              />
            </div>
          </motion.div>

          {/* Floating Secondary Image */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute bottom-20 left-0 w-[50%] h-[40%] z-20 shadow-2xl border-4 border-cream-white"
          >
             <div className="relative w-full h-full overflow-hidden">
              <Image 
                src={heroContent.secondaryImage} 
                alt="Detail Shot" 
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Decorative Circle Text */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-[-20px] w-32 h-32 z-30 hidden md:flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full fill-deep-charcoal">
              <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
              <text fontSize="14" fontWeight="bold" letterSpacing="2">
                <textPath href="#circlePath">
                 • PREMIUM • HANDCRAFTED • LUXURY •
                </textPath>
              </text>
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
