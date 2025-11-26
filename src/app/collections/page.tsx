'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';

const collections = [
  {
    title: "Luxury Boxes",
    description: "Exquisite assortments for the discerning taste.",
    image: "/The_Luxury_Food_Trunk_1451774_1.png.jpeg",
    link: "/shop?category=Luxury"
  },
  {
    title: "For Him / For Her",
    description: "Thoughtfully curated gifts for your special someone.",
    image: "/For_Him_15638a8d-7212-46f8-a13d-c597411cbb43.jpg.jpeg",
    link: "/shop?category=Personalized"
  },
  {
    title: "Festive Hampers",
    description: "Celebrate the season with joy and abundance.",
    image: "/DiwaliRitual_14517891_a8376168-e32f-4a8e-a690-e93f009590ab.png",
    link: "/shop?category=Seasonal"
  },
  {
    title: "Corporate Elite Series",
    description: "Professional gifting that leaves a lasting impression.",
    image: "/corporate-gifting-BNR_1_1600x.jpg.jpeg",
    link: "/corporate"
  }
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-white text-deep-charcoal font-sans">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Collections</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover our range of meticulously designed collections, each telling a unique story of elegance and thoughtfulness.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] overflow-hidden rounded-xl cursor-pointer"
            >
              <Link href={collection.link}>
                <img 
                  src={collection.image} 
                  alt={collection.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex flex-col justify-center items-center text-center p-8">
                  <h2 className="text-3xl font-serif font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{collection.title}</h2>
                  <p className="text-white/90 text-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {collection.description}
                  </p>
                  <span className="mt-6 inline-block border border-white text-white px-6 py-2 text-sm uppercase tracking-widest hover:bg-white hover:text-deep-charcoal transition-colors opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200">
                    Explore
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
