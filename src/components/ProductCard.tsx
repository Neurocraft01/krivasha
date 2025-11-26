'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  rating?: number;
  reviews?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, rating, reviews }) => {
  return (
    <Link href={`/products/${id}`} className="group cursor-pointer block">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4">
        {image ? (
            <Image 
            src={image} 
            alt={name} 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
        ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-400">
                <span>No Image</span>
            </div>
        )}
        
        {/* Quick Add Overlay (Optional - can be added later) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <h3 className="text-lg font-serif font-bold text-deep-charcoal group-hover:text-soft-gold transition-colors mb-1">{name}</h3>
      
      <div className="flex items-center mb-2">
        {rating && (
            <div className="flex text-soft-gold text-sm">
                {'★'.repeat(Math.floor(rating))}
                <span className="text-gray-300">{'★'.repeat(5 - Math.floor(rating))}</span>
            </div>
        )}
        {reviews && <span className="text-xs text-gray-400 ml-2">({reviews})</span>}
      </div>
      
      <p className="text-deep-charcoal font-medium">{price}</p>
    </Link>
  );
};

export default ProductCard;
