'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { motion } from 'framer-motion';
import { Target, Heart, Gift, Users, Leaf, Award, Truck, PenTool } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream-white text-deep-charcoal">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative bg-deep-charcoal text-cream-white py-24 px-4">
          <div className="container mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif font-bold mb-6"
            >
              About Krivasha
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light"
            >
              More than a gesture — it’s an experience, a story, and a symbol of connection.
            </motion.p>
          </div>
        </div>

        {/* Intro & Story */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <ScrollReveal className="mb-20 text-center">
              <p className="text-2xl font-serif text-deep-charcoal leading-relaxed mb-6 italic">
                "Founded with a vision to redefine the art of gifting, Krivasha has emerged as one of India’s leading brands offering premium, thoughtful, and personalized gifts for every occasion."
              </p>
            </ScrollReveal>

            <ScrollReveal className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-deep-charcoal mb-8">Our Story</h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  The journey of Krivasha began with a simple idea: to make gifting effortless, elegant, and impactful. Over the years, gifting had become mechanical—repetitive items, last-minute choices, and generic packaging. We saw an opportunity to bring heart and creativity back into this beautiful tradition.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  With a passion for innovation and a deep understanding of human emotion, Krivasha was born—a brand built to inspire joy through thoughtful gifting. From humble beginnings to becoming a trusted partner for leading corporate houses and individual clients, Krivasha has stayed true to one belief: a perfect gift can speak more than words ever could.
                </p>
              </div>
              <div className="bg-blush-beige/30 rounded-none p-12 h-full flex items-center justify-center border border-blush-beige">
                <Gift size={120} className="text-soft-gold opacity-80" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <ScrollReveal className="bg-cream-white p-10 border border-blush-beige">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-deep-charcoal rounded-full text-soft-gold">
                    <Target size={24} />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-deep-charcoal">Our Vision</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Krivasha Gifting aims to become the most trusted and admired gifting brand in India and beyond, synonymous with high quality, creativity, and trust. Our aim is to create a delightful experience for both the giver and the receiver of the gift by blending innovation and sentimental value in every product we offer.
                </p>
              </ScrollReveal>

              <ScrollReveal className="bg-cream-white p-10 border border-blush-beige">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-deep-charcoal rounded-full text-soft-gold">
                    <Heart size={24} />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-deep-charcoal">Our Mission</h2>
                </div>
                <p className="text-gray-600 mb-4 text-lg">
                  Our mission is simple: to craft gifts that connect people, express emotions, and celebrate relationships. We strive to:
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-soft-gold rounded-full"></span>
                    Offer a wide range of unique and customizable gifting solutions.
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-soft-gold rounded-full"></span>
                    Deliver excellence through superior product quality and elegant packaging.
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-soft-gold rounded-full"></span>
                    Provide seamless customer service and timely delivery.
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="w-2 h-2 bg-soft-gold rounded-full"></span>
                    Create sustainable eco-friendly gifting options for a better tomorrow.
                  </li>
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Why Choose Krivasha */}
        <section className="py-20 px-4 bg-deep-charcoal text-cream-white">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4">Why Choose Krivasha?</h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Award, title: "Premium Quality", desc: "Rigorously checked materials ensuring durability and elegance." },
                { icon: PenTool, title: "Creative Design", desc: "In-house team exploring new trends blending aesthetics and purpose." },
                { icon: Users, title: "Customization Expertise", desc: "Transforming ideas into tangible memories with personalized touches." },
                { icon: Truck, title: "Timely Delivery", desc: "Robust logistics ensuring timely delivery across India." },
                { icon: Leaf, title: "Sustainable Approach", desc: "Eco-conscious gifts, recyclable packaging, and handmade items." },
                { icon: Heart, title: "Customer Care", desc: "Personal attention for every order, building long-term relationships." }
              ].map((item, idx) => (
                <ScrollReveal key={idx} className="flex flex-col items-center text-center group">
                  <div className="bg-white/10 p-6 rounded-full mb-6 text-soft-gold group-hover:bg-soft-gold group-hover:text-deep-charcoal transition-colors duration-300">
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
