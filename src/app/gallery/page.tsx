'use client';

import { useData } from '@/context/DataContext';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Section from '@/components/Section';

export default function GalleryPage() {
  const { galleryImages } = useData();

  // Fallback images for demo purposes if no images are in the database
  const fallbackImages = [
    { id: 'f1', url: '/Anniversary_e2800e06-ba61-4b8b-bd17-68cb5d0fc156_376x268.jpg.jpeg', title: 'Celebrating Love', category: 'Anniversary' },
    { id: 'f2', url: '/BIRTHDAY_4d1b6376-e4be-4e73-9cb4-5164caf2cbe3_376x268.jpg.jpeg', title: 'Birthday Joy', category: 'Birthday' },
    { id: 'f3', url: '/MomentsforMomHamper_1463761_1.jpg.jpeg', title: 'Moments for Mom', category: 'Occasion' },
    { id: 'f4', url: '/The_Select_by_Anamika_Khanna.png', title: 'Exclusive Selection', category: 'Exclusive' },
    { id: 'f5', url: '/wedding-section-IMG_1.jpg_2.jpeg', title: 'Wedding Bliss', category: 'Wedding' },
    { id: 'f6', url: '/Masaba-web-banner-WEB_1_1600x.jpg.jpeg', title: 'Festive Vibes', category: 'Festive' },
  ];

  const displayImages = galleryImages.length > 0 ? galleryImages : fallbackImages;

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <Section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Our Memories
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            A collection of beautiful moments and creations from Krivasha.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg bg-white"
            >
              <Image
                src={image.url}
                alt={image.title || 'Memory'}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {displayImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No memories shared yet. Check back soon!</p>
          </div>
        )}
      </Section>
    </div>
  );
}
