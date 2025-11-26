'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useData } from '@/context/DataContext';
import { Filter, X } from 'lucide-react';

export default function ShopPage() {
  const { products, getFormattedPrice } = useData();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(10000);

  const categories = ['All', 'Best Seller', 'Birthday', 'Anniversary', 'Wedding', 'Corporate'];
  const occasions = ['Birthday', 'Anniversary', 'Wedding', 'Housewarming', 'Baby Shower'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;
    return matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen flex flex-col bg-cream-white text-deep-charcoal font-sans">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <button 
            className="md:hidden flex items-center gap-2 bg-deep-charcoal text-white px-4 py-2 rounded-lg w-fit"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter size={20} /> Filters
          </button>

          {/* Sidebar Filters */}
          <aside className={`
            fixed inset-0 bg-white z-50 p-6 transform transition-transform duration-300 md:relative md:transform-none md:bg-transparent md:p-0 md:w-64 md:block
            ${isFilterOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}>
            <div className="flex justify-between items-center mb-6 md:hidden">
              <h2 className="text-xl font-bold font-serif">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
            </div>

            <div className="space-y-8">
              {/* Categories */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 border-b border-blush-beige pb-2">Categories</h3>
                <ul className="space-y-2">
                  {categories.map(cat => (
                    <li key={cat}>
                      <button 
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-sm hover:text-soft-gold transition-colors ${selectedCategory === cat ? 'font-bold text-soft-gold' : 'text-gray-600'}`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 border-b border-blush-beige pb-2">Price Range</h3>
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-soft-gold"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>₹0</span>
                  <span>₹{priceRange}</span>
                </div>
              </div>

              {/* Occasion */}
              <div>
                <h3 className="font-serif font-bold text-lg mb-4 border-b border-blush-beige pb-2">Occasion</h3>
                <ul className="space-y-2">
                  {occasions.map(occ => (
                    <li key={occ} className="flex items-center gap-2">
                      <input type="checkbox" className="accent-soft-gold" />
                      <span className="text-sm text-gray-600">{occ}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-serif font-bold">Shop All</h1>
              <span className="text-gray-500">{filteredProducts.length} Products</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  {...product} 
                  price={product.formattedPrice || getFormattedPrice(product.price)}
                />
              ))}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
