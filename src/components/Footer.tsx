'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, Gift } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-deep-charcoal text-cream-white pt-20 pb-10 border-t border-soft-gold/20">
      <div className="container mx-auto px-4">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand & Newsletter */}
          <motion.div variants={item} className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold text-cream-white mb-6">
              <Gift className="w-6 h-6 text-soft-gold" />
              <span>Krivasha</span>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Curating moments of joy with premium, handcrafted gifts for every occasion.
            </p>
            <h3 className="text-lg font-serif font-bold mb-4 text-soft-gold">Join our Newsletter</h3>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="bg-white/10 text-white px-4 py-3 focus:outline-none focus:border-soft-gold border border-transparent transition-colors w-full placeholder-gray-500"
              />
              <button className="bg-soft-gold text-deep-charcoal px-4 py-3 font-bold hover:bg-white transition-colors uppercase tracking-wider text-sm">
                Subscribe
              </button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={item}>
            <h3 className="text-lg font-serif font-bold mb-6 text-soft-gold">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/about" className="hover:text-soft-gold transition-colors">About Us</Link></li>
              <li><Link href="/shop" className="hover:text-soft-gold transition-colors">Shop All</Link></li>
              <li><Link href="/collections" className="hover:text-soft-gold transition-colors">Collections</Link></li>
              <li><Link href="/corporate" className="hover:text-soft-gold transition-colors">Corporate Gifting</Link></li>
              <li><Link href="/contact" className="hover:text-soft-gold transition-colors">Contact Us</Link></li>
            </ul>
          </motion.div>

          {/* Collections */}
          <motion.div variants={item}>
            <h3 className="text-lg font-serif font-bold mb-6 text-soft-gold">Collections</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/shop?category=Birthday" className="hover:text-soft-gold transition-colors">Birthday Gifts</Link></li>
              <li><Link href="/shop?category=Anniversary" className="hover:text-soft-gold transition-colors">Anniversary Gifts</Link></li>
              <li><Link href="/shop?category=Wedding" className="hover:text-soft-gold transition-colors">Wedding Hampers</Link></li>
              <li><Link href="/shop?category=Personalized" className="hover:text-soft-gold transition-colors">Personalized Gifts</Link></li>
              <li><Link href="/shop?category=Seasonal" className="hover:text-soft-gold transition-colors">Festive Specials</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={item}>
            <h3 className="text-lg font-serif font-bold mb-6 text-soft-gold">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-soft-gold mt-1" />
                <div>
                    <span className="block text-white">+91-81081-90591</span>
                    <span className="text-xs">Mon-Sat, 10am-7pm</span>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-soft-gold" />
                <span className="text-white">contact@krivasha.com</span>
              </li>
              <li className="pt-4">
                <div className="flex space-x-4">
                    <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-soft-gold hover:text-deep-charcoal transition-colors"><Facebook className="w-5 h-5" /></Link>
                    <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-soft-gold hover:text-deep-charcoal transition-colors"><Instagram className="w-5 h-5" /></Link>
                    <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-soft-gold hover:text-deep-charcoal transition-colors"><Youtube className="w-5 h-5" /></Link>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2025, Krivasha Gifting. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-soft-gold">Privacy Policy</Link>
            <Link href="#" className="hover:text-soft-gold">Terms of Service</Link>
            <Link href="#" className="hover:text-soft-gold">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
