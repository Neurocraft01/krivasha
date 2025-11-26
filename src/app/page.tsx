'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import CategoryReveal from '@/components/CategoryReveal';
import WhyChooseUs from '@/components/WhyChooseUs';
import Link from 'next/link';
import { useData } from '@/context/DataContext';
import { ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { products, testimonials } = useData();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const bestSellers = products.filter(p => p.category === 'Best Seller').slice(0, 4);

  useEffect(() => {
    if (testimonials.length > 0) {
        const timer = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }
  }, [testimonials.length]);

  const nextTestimonial = () => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
      setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream-white text-deep-charcoal overflow-x-hidden">
      <Header />
      
      <main className="flex-grow">
        <Hero />

        {/* Featured Categories - Hover Reveal */}
        <CategoryReveal />

        {/* Featured Products - Minimal Grid */}
        <Section className="bg-white py-24">
          <div className="flex justify-between items-end mb-12">
            <div>
                <h2 className="text-4xl font-serif font-bold mb-2">Curated Selections</h2>
                <p className="text-gray-500">Handpicked treasures for your loved ones</p>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-soft-gold transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {bestSellers.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" 
                    />
                    {/* Minimal Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-xl mb-1 group-hover:text-soft-gold transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-sm">{product.formattedPrice}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-soft-gold transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </Section>

        {/* Why Choose Us - Interactive Accordion */}
        <WhyChooseUs />

        {/* Testimonials - Large & Bold */}
        <Section className="bg-cream-white py-32 relative">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Star size={40} className="text-soft-gold mx-auto mb-8" fill="currentColor" />
            
            <div className="min-h-[200px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {testimonials.length > 0 && (
                        <motion.div
                            key={currentTestimonial}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-12">
                            "{testimonials[currentTestimonial].text}"
                            </h2>
                            <div>
                            <p className="font-bold text-lg tracking-wide uppercase">{testimonials[currentTestimonial].author}</p>
                            <p className="text-gray-500 text-sm uppercase tracking-widest mt-2">{testimonials[currentTestimonial].role}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center gap-4 mt-12">
                <button onClick={prevTestimonial} className="p-2 rounded-full border border-gray-300 hover:border-deep-charcoal hover:bg-deep-charcoal hover:text-white transition-all">
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextTestimonial} className="p-2 rounded-full border border-gray-300 hover:border-deep-charcoal hover:bg-deep-charcoal hover:text-white transition-all">
                    <ChevronRight size={20} />
                </button>
            </div>
          </div>
        </Section>

        {/* Memories Teaser - Masonry-ish */}
        <Section className="bg-white py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-5xl font-serif font-bold mb-6">Cherished <br/> Memories</h2>
                <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
                  Take a look at our collection of beautiful memories and creations. We cherish every moment and every gift we create.
                </p>
                <Link href="/gallery" className="inline-block border-b border-deep-charcoal pb-1 text-deep-charcoal hover:text-soft-gold hover:border-soft-gold transition-colors uppercase tracking-widest text-sm">
                  View Full Gallery
                </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                    <div className="aspect-[3/4] relative overflow-hidden">
                        <img src="/Anniversary_e2800e06-ba61-4b8b-bd17-68cb5d0fc156_376x268.jpg.jpeg" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Memory 1" />
                    </div>
                    <div className="aspect-square relative overflow-hidden">
                        <img src="/MomentsforMomHamper_1463761_1.jpg.jpeg" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Memory 2" />
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="aspect-square relative overflow-hidden">
                        <img src="/BIRTHDAY_4d1b6376-e4be-4e73-9cb4-5164caf2cbe3_376x268.jpg.jpeg" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Memory 3" />
                    </div>
                    <div className="aspect-[3/4] relative overflow-hidden">
                        <img src="/The_Select_by_Anamika_Khanna.png" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Memory 4" />
                    </div>
                </div>
            </div>
          </div>
        </Section>

      </main>

      <Footer />
    </div>
  );
}

