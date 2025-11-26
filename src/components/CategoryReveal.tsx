'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function CategoryReveal() {
  const { siteCategories } = useData();
  const [activeIndex, setActiveIndex] = useState(0);

  // Fallback if no categories are defined yet
  if (!siteCategories || siteCategories.length === 0) {
      return null;
  }

  return (
    <section className="py-24 bg-cream-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left: List */}
          <div className="w-full lg:w-1/2 z-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-12">
              Curated Collections
            </h2>
            <div className="flex flex-col">
              {siteCategories.map((cat, index) => (
                <Link 
                  key={cat.id} 
                  href={cat.link}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="group relative border-b border-gray-200 py-8 transition-colors hover:border-deep-charcoal"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-4xl md:text-5xl font-serif transition-colors duration-300 ${activeIndex === index ? 'text-deep-charcoal' : 'text-gray-300'}`}>
                      {cat.title}
                    </span>
                    <ArrowUpRight 
                      className={`transition-transform duration-300 ${activeIndex === index ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-4 translate-y-4'}`} 
                      size={32} 
                    />
                  </div>
                  <p className={`mt-2 text-sm text-gray-500 overflow-hidden transition-all duration-300 ${activeIndex === index ? 'h-6 opacity-100' : 'h-0 opacity-0'}`}>
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Image Reveal */}
          <div className="w-full lg:w-1/2 h-[500px] relative hidden lg:block">
            <div className="absolute inset-0 w-full h-full">
                <AnimatePresence mode="wait">
                    {siteCategories[activeIndex] && (
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, scale: 1.1, rotate: -2 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 w-full h-full rounded-lg overflow-hidden shadow-2xl"
                        >
                            <Image 
                                src={siteCategories[activeIndex].image} 
                                alt={siteCategories[activeIndex].title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
                        </motion.div>
                    )}
                </AnimatePresence>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-soft-gold/20 rounded-full blur-3xl" />
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-deep-charcoal/10 rounded-full blur-3xl" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
