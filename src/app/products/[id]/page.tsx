import { products } from '@/data/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, Truck, ShieldCheck, Gift, ChevronRight } from 'lucide-react';

// This is required for static site generation with dynamic routes
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Calculate delivery date (3 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream-white text-deep-charcoal">
      <Header />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-soft-gold transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/shop" className="hover:text-soft-gold transition-colors">Shop</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-deep-charcoal font-medium">{product.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Product Image Gallery */}
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/5] bg-white overflow-hidden shadow-sm">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-widest text-deep-charcoal">
                  Best Seller
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-white relative cursor-pointer border border-transparent hover:border-soft-gold transition-colors">
                     <Image 
                      src={product.image} 
                      alt={`View ${i+1}`} 
                      fill 
                      className="object-cover opacity-80 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:w-1/2 flex flex-col">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-deep-charcoal mb-4 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center mb-6 gap-4">
                <div className="flex text-soft-gold text-lg">
                  {'★'.repeat(Math.floor(product.rating))}
                  <span className="text-gray-300">{'★'.repeat(5 - Math.floor(product.rating))}</span>
                </div>
                <span className="text-gray-500 text-sm border-l border-gray-300 pl-4">{product.reviews} Reviews</span>
              </div>

              <p className="text-3xl font-serif text-soft-gold mb-8">{product.formattedPrice}</p>

              <div className="prose text-gray-600 mb-8 leading-relaxed">
                <p>{product.description}</p>
              </div>

              {/* Personalization */}
              <div className="mb-8 p-6 bg-white border border-gray-100">
                <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-soft-gold" />
                  Personalize this Gift
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Recipient Name</label>
                    <input type="text" placeholder="Enter name here..." className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-soft-gold bg-transparent transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Gift Message</label>
                    <textarea placeholder="Write a heartfelt message..." rows={2} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-soft-gold bg-transparent transition-colors resize-none"></textarea>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link 
                  href={`/corporate?product=${encodeURIComponent(product.name)}`}
                  className="flex-1 bg-deep-charcoal text-white py-4 px-8 font-bold hover:bg-soft-gold hover:text-deep-charcoal transition-colors uppercase tracking-widest text-sm border border-deep-charcoal text-center"
                >
                  Request a Quote
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mb-8 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-soft-gold" />
                  <span>Free Delivery on orders over ₹999</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-soft-gold" />
                  <span>Quality Guarantee</span>
                </div>
              </div>

              {/* Delivery Estimate */}
              <div className="bg-soft-gold/10 p-4 mb-8 flex items-center gap-3 text-deep-charcoal">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm">
                  Order now to receive by <span className="font-bold">{formattedDeliveryDate}</span>
                </p>
              </div>

              {/* Accordions */}
              <div className="border-t border-gray-200">
                <details className="group py-4 border-b border-gray-200 cursor-pointer">
                  <summary className="flex justify-between items-center font-serif font-bold list-none">
                    <span>Product Details</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </summary>
                  <div className="text-gray-600 mt-4 text-sm leading-relaxed">
                    <p>Handcrafted with precision and care. Each item in this set is selected for its premium quality and aesthetic appeal. Perfect for making a lasting impression.</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Premium materials</li>
                      <li>Artisanal craftsmanship</li>
                      <li>Eco-friendly packaging</li>
                    </ul>
                  </div>
                </details>
                <details className="group py-4 border-b border-gray-200 cursor-pointer">
                  <summary className="flex justify-between items-center font-serif font-bold list-none">
                    <span>Shipping & Returns</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </summary>
                  <div className="text-gray-600 mt-4 text-sm leading-relaxed">
                    <p>We offer free shipping on all orders above ₹999. Standard delivery takes 3-5 business days. If you are not completely satisfied with your purchase, you can return it within 7 days for a full refund.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>

          {/* You May Also Like */}
          <div className="mt-24">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {products.slice(0, 4).map((p) => (
                <Link href={`/products/${p.id}`} key={p.id} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-white">
                    <Image 
                      src={p.image} 
                      alt={p.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-1 group-hover:text-soft-gold transition-colors">{p.name}</h3>
                  <p className="text-gray-500">{p.formattedPrice}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
