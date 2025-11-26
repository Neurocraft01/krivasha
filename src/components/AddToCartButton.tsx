'use client';

import { useCart } from '@/context/CartContext';
import { Product } from '@/data/products';
import { motion } from 'framer-motion';

const AddToCartButton = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => addToCart(product)}
      className="flex-1 bg-deep-charcoal text-white py-4 px-8 font-bold hover:bg-soft-gold hover:text-deep-charcoal transition-colors uppercase tracking-widest text-sm border border-deep-charcoal"
    >
      Add to Cart
    </motion.button>
  );
};

export default AddToCartButton;
