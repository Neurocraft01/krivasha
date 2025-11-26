'use client';

import Link from 'next/link';
import { Search, User, Menu, X, Gift } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/collections', label: 'Collections' },
    { href: '/corporate', label: 'Corporate Gifting' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="w-full bg-cream-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-blush-beige">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold text-deep-charcoal hover:text-soft-gold transition-colors">
          <Gift className="w-6 h-6 text-soft-gold" />
          <span>Krivasha</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="text-sm font-medium text-deep-charcoal hover:text-soft-gold transition-colors uppercase tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-white/50 rounded-full px-3 py-1 border border-blush-beige focus-within:border-soft-gold transition-colors">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none focus:outline-none text-sm px-2 w-32 lg:w-48 text-deep-charcoal placeholder-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <button className="hidden md:flex items-center space-x-2 text-deep-charcoal hover:text-soft-gold transition-colors">
            <User className="w-5 h-5" />
            <span className="text-sm font-medium">Login</span>
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-deep-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream-white border-t border-blush-beige overflow-hidden"
          >
            <nav className="flex flex-col p-4 space-y-4">
              <form onSubmit={handleSearch} className="flex items-center bg-white rounded-lg px-3 py-2 border border-blush-beige mb-4">
                <Search className="w-5 h-5 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-transparent border-none focus:outline-none text-sm px-2 w-full text-deep-charcoal"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-deep-charcoal hover:text-soft-gold font-medium py-2 border-b border-blush-beige/30"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button className="flex items-center space-x-2 text-deep-charcoal hover:text-soft-gold py-2">
                <User className="w-5 h-5" />
                <span>Login / Sign Up</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
