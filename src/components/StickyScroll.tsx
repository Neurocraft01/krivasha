'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Gift, Truck, Package } from 'lucide-react';

const features = [
  {
    title: "Handcrafted Perfection",
    description: "Every item is selected with purpose and wrapped with precision. We believe that the presentation is just as important as the gift itself.",
    icon: Star,
    color: "bg-soft-gold"
  },
  {
    title: "Premium Packaging",
    description: "Our signature boxes are designed to be keepsakes. Luxurious textures, gold foiling, and satin ribbons create an unboxing experience like no other.",
    icon: Gift,
    color: "bg-deep-charcoal"
  },
  {
    title: "Timely Delivery",
    description: "We understand the importance of timing. Our logistics partners ensure your gifts arrive exactly when they are meant to, in pristine condition.",
    icon: Truck,
    color: "bg-soft-gold"
  },
  {
    title: "Bespoke Customization",
    description: "Make it truly yours. From handwritten notes to custom branding, we offer a range of personalization options to add that special touch.",
    icon: Package,
    color: "bg-deep-charcoal"
  }
];

export default function StickyScroll() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-deep-charcoal text-cream-white">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest uppercase text-soft-gold mb-8">
              Why Choose Us
            </h2>
            <div className="relative h-[300px]">
              {features.map((feature, index) => {
                // Calculate opacity based on scroll position
                const start = index / features.length;
                const end = (index + 1) / features.length;
                const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
                const y = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [50, 0, 0, -50]);
                
                return (
                  <motion.div 
                    key={index}
                    style={{ opacity, y }}
                    className="absolute top-0 left-0 w-full"
                  >
                    <feature.icon size={48} className="mb-6 text-soft-gold" />
                    <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-gray-400 max-w-md leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Visuals */}
          <div className="relative h-[500px] w-full hidden lg:block">
             {/* Background Circle */}
             <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                    style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, 360]) }}
                    className="w-[500px] h-[500px] border border-white/10 rounded-full flex items-center justify-center"
                >
                    <div className="w-[300px] h-[300px] border border-white/20 rounded-full" />
                </motion.div>
             </div>
             
             {/* Center Image/Icon */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10">
                    <Gift size={64} className="text-soft-gold" />
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
