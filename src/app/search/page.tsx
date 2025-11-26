'use client';

import { useData } from '@/context/DataContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SearchResults() {
  const { products, getFormattedPrice } = useData();
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const query = q.toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query) ||
    product.description?.toLowerCase().includes(query) ||
    product.category?.toLowerCase().includes(query)
  );

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {query ? `Search Results for "${q}"` : 'All Products'}
      </h1>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              {...product} 
              price={product.formattedPrice || getFormattedPrice(product.price)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">No products found matching your search.</p>
          <Link href="/" className="text-pink-600 font-semibold hover:underline">
            Back to Home
          </Link>
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <Suspense fallback={<div className="flex-grow flex items-center justify-center">Loading...</div>}>
        <SearchResults />
      </Suspense>
      <Footer />
    </div>
  );
}
