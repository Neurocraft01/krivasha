'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, Gift, Truck, Package, ShieldCheck, HeartHandshake, Clock, Sparkles } from 'lucide-react';
import { useData } from '@/context/DataContext';

// Map icon names to components
const iconMap: { [key: string]: any } = {
  Star,
  Gift,
  Truck,
  Package,
  ShieldCheck,
  HeartHandshake,
  Clock,
  Sparkles
};

export default function WhyChooseUs() {
  const { features } = useData();
  const [activeId, setActiveId] = useState<string>('1'); // Default first one active

  // Fallback if no features are defined yet
  if (!features || features.length === 0) {
      return null;
  }

  return (
    <section className="py-24 bg-cream-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
            <span className="text-soft-gold font-medium tracking-widest uppercase text-sm mb-2 block">Our Promise</span>
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-deep-charcoal">Why Choose Us</h2>
        </div>

        <div className="flex flex-col lg:flex-row h-[800px] lg:h-[600px] gap-4">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon] || Star;
            return (
            <motion.div
              key={feature.id}
              onHoverStart={() => setActiveId(String(feature.id))}
              onClick={() => setActiveId(String(feature.id))}
              className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
              animate={{ 
                flex: activeId === String(feature.id) ? 3.5 : 1,
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} // Custom ease for smooth snap
            >
              {/* Background Image */}
              {/* Note: The original component used an image property which is not in the Feature interface. 
                  We will use a placeholder or a default image if not available, or maybe the icon as a background pattern?
                  For now, let's use a solid color or gradient if no image is available, or reuse the hero image if we had one.
                  Actually, the Feature interface doesn't have an image. 
                  Let's use a gradient background for now to keep it simple and working.
              */}
              <div className="absolute inset-0 bg-gradient-to-br from-deep-charcoal to-gray-900" />
              
              {/* Dark Overlay */}
              <div className={`absolute inset-0 transition-colors duration-500 ${activeId === String(feature.id) ? 'bg-black/20' : 'bg-deep-charcoal/70'}`} />

              {/* Content Container */}
              <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between text-white">
                
                {/* Top: Number & Icon */}
                <div className="flex justify-between items-start">
                    <span className={`text-2xl font-serif italic transition-opacity duration-500 ${activeId === String(feature.id) ? 'opacity-100' : 'opacity-60'}`}>
                        {String(feature.id).padStart(2, '0')}
                    </span>
                    <div className={`p-3 rounded-full backdrop-blur-md border border-white/20 transition-all duration-500 ${activeId === String(feature.id) ? 'bg-soft-gold text-deep-charcoal rotate-0' : 'bg-white/10 text-white -rotate-12'}`}>
                        <Icon size={24} />
                    </div>
                </div>

                {/* Bottom: Title & Description */}
                <div className="relative overflow-hidden">
                    <h3 className={`text-3xl md:text-4xl font-serif font-bold mb-4 transition-all duration-500 ${activeId === String(feature.id) ? 'translate-y-0' : 'translate-y-8'}`}>
                        {feature.title}
                    </h3>
                    
                    <motion.div
                        initial={false}
                        animate={{ 
                            opacity: activeId === String(feature.id) ? 1 : 0,
                            height: activeId === String(feature.id) ? 'auto' : 0,
                            marginTop: activeId === String(feature.id) ? 16 : 0
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-sm md:text-lg text-white/90 leading-relaxed max-w-lg">
                            {feature.description}
                        </p>
                    </motion.div>

                    {/* Vertical Text for Inactive State (Desktop only) */}
                    <div className={`absolute bottom-0 left-0 origin-bottom-left -rotate-90 translate-y-full w-[300px] hidden lg:block transition-opacity duration-500 ${activeId !== String(feature.id) ? 'opacity-100 delay-300' : 'opacity-0'}`}>
                         <span className="text-2xl font-serif tracking-widest uppercase text-white/50 whitespace-nowrap">
                            {feature.title}
                         </span>
                    </div>
                </div>
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
