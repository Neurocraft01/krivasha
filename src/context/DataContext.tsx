"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

// Define types
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  formattedPrice?: string;
  stock?: number;
  rating?: number;
  reviews?: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  status: 'Active' | 'Inactive';
  tier: 'gold' | 'silver' | 'bronze';
  joinedAt: string;
  lastOrder?: string;
  totalSpent?: number;
}

export interface Quote {
  id: string;
  customerId: string;
  items: { productId: string; quantity: number; unitPrice: number }[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  validUntil?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
}

// Site Content Types
export interface HeroContent {
  title: string;
  subtitle: string;
  mainImage: string;
  secondaryImage: string;
  estYear: string;
}

export interface SiteCategory {
  id: string;
  title: string;
  image: string;
  description: string;
  link: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  role: string;
}

interface DataContextType {
  products: Product[];
  customers: Customer[];
  quotes: Quote[];
  galleryImages: GalleryImage[];
  contactMessages: ContactMessage[];
  heroContent: HeroContent;
  siteCategories: SiteCategory[];
  features: Feature[];
  testimonials: Testimonial[];
  
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  
  addCustomer: (customer: Customer) => Promise<void>;
  updateCustomer: (customer: Customer) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  
  addQuote: (quote: Quote) => Promise<void>;
  updateQuoteStatus: (id: string, status: Quote['status']) => Promise<void>;
  
  addGalleryImage: (image: GalleryImage) => Promise<void>;
  deleteGalleryImage: (id: string) => Promise<void>;
  
  addContactMessage: (message: ContactMessage) => Promise<void>;
  updateContactMessageStatus: (id: string, status: ContactMessage['status']) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;

  updateHeroContent: (content: HeroContent) => void;
  updateSiteCategories: (categories: SiteCategory[]) => void;
  updateFeatures: (features: Feature[]) => void;
  updateTestimonials: (testimonials: Testimonial[]) => void;

  getFormattedPrice: (price: number) => string;
  bulkUpdatePrices: (percentage: number, type: 'increase' | 'decrease' | 'discount') => Promise<void>;
  bulkAddProducts: (products: Product[]) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Data
const initialProducts: Product[] = [
  { id: '1', name: 'Luxury Hamper', price: 5000, category: 'Corporate', image: '/corporate-gifting-BNR_1_1600x.jpg.jpeg', description: 'Premium selection for executives', stock: 50, rating: 4.8, reviews: 12 },
  { id: '2', name: 'Wedding Bliss', price: 8000, category: 'Wedding', image: '/wedding-section-IMG_1.jpg_2.jpeg', description: 'Perfect for the special day', stock: 20, rating: 4.9, reviews: 8 },
  { id: '3', name: 'Birthday Surprise', price: 3000, category: 'Birthday', image: '/BIRTHDAY_4d1b6376-e4be-4e73-9cb4-5164caf2cbe3_376x268.jpg.jpeg', description: 'Make their day special', stock: 100, rating: 4.7, reviews: 25 },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', name: 'John Doe', email: 'john@corp.com', company: 'Corp Inc.', status: 'Active', tier: 'gold', joinedAt: new Date().toISOString() },
    { id: '2', name: 'Jane Smith', email: 'jane@enterprise.com', company: 'Enterprise Ltd.', status: 'Active', tier: 'silver', joinedAt: new Date().toISOString() },
  ]);
  const [quotes, setQuotes] = useState<Quote[]>([
    {
      id: 'q1',
      customerId: '1',
      items: [{ productId: '1', quantity: 10, unitPrice: 1200 }],
      totalAmount: 12000,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
  ]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  
  // Site Content State
  const [heroContent, setHeroContent] = useState<HeroContent>({
    title: 'The Art of Gifting',
    subtitle: 'Curating moments that linger. We blend luxury with emotion to create gifts that tell a story.',
    mainImage: '/Masaba-web-banner-WEB_1_1600x.jpg.jpeg',
    secondaryImage: '/wedding-section-IMG_1.jpg_2.jpeg',
    estYear: '2024'
  });

  const [siteCategories, setSiteCategories] = useState<SiteCategory[]>([
    { id: '1', title: 'Birthday', image: '/BIRTHDAY_4d1b6376-e4be-4e73-9cb4-5164caf2cbe3_376x268.jpg.jpeg', description: 'Celebrate another year of joy', link: '/shop?category=Birthday' },
    { id: '2', title: 'Anniversary', image: '/Anniversary_e2800e06-ba61-4b8b-bd17-68cb5d0fc156_376x268.jpg.jpeg', description: 'Timeless gifts for timeless love', link: '/shop?category=Anniversary' },
    { id: '3', title: 'Wedding', image: '/wedding-section-IMG_1.jpg_2.jpeg', description: 'Elegant beginnings start here', link: '/shop?category=Wedding' },
    { id: '4', title: 'Corporate', image: '/corporate-gifting-BNR_1_1600x.jpg.jpeg', description: 'Impress clients and partners', link: '/corporate' },
    { id: '5', title: 'Personalized', image: '/PersonalizedSnakes_Ladders_1457597_1_1.jpg.jpeg', description: 'Made uniquely for them', link: '/shop?category=Personalized' },
    { id: '6', title: 'Seasonal', image: '/chirstmas-BNR-web_1_1600x.jpg.jpeg', description: 'Festive cheer in every box', link: '/shop?category=Seasonal' },
  ]);

  const [features, setFeatures] = useState<Feature[]>([
    { id: '01', title: "Handcrafted", description: "Every item is selected with purpose and wrapped with precision. We believe that the presentation is just as important as the gift itself.", icon: "Star" },
    { id: '02', title: "Premium", description: "Our signature boxes are designed to be keepsakes. Luxurious textures, gold foiling, and satin ribbons create an unboxing experience like no other.", icon: "Gift" },
    { id: '03', title: "Timely", description: "We understand the importance of timing. Our logistics partners ensure your gifts arrive exactly when they are meant to, in pristine condition.", icon: "Truck" },
    { id: '04', title: "Bespoke", description: "Make it truly yours. From handwritten notes to custom branding, we offer a range of personalization options to add that special touch.", icon: "Package" }
  ]);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    { id: '1', author: 'Sarah J.', text: 'The packaging was exquisite and the gift itself was perfect. Highly recommended!', role: 'Verified Buyer' },
    { id: '2', author: 'Michael T.', text: 'Krivasha made our corporate gifting so easy and elegant. Our clients loved it.', role: 'CEO, TechCorp' },
    { id: '3', author: 'Priya M.', text: 'Beautifully curated hampers. The attention to detail is amazing.', role: 'Wedding Planner' },
  ]);

  const [isInitialized, setIsInitialized] = useState(false);

  const getFormattedPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  useEffect(() => {
    const loadData = async () => {
      // Try to load from localStorage first for speed/offline
      const savedProducts = localStorage.getItem('products');
      const savedCustomers = localStorage.getItem('customers');
      const savedQuotes = localStorage.getItem('quotes');
      const savedGallery = localStorage.getItem('galleryImages');
      const savedContacts = localStorage.getItem('contactMessages');
      const savedHero = localStorage.getItem('heroContent');
      const savedCategories = localStorage.getItem('siteCategories');
      const savedFeatures = localStorage.getItem('features');
      const savedTestimonials = localStorage.getItem('testimonials');

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedCustomers) setCustomers(JSON.parse(savedCustomers));
      if (savedQuotes) setQuotes(JSON.parse(savedQuotes));
      if (savedGallery) setGalleryImages(JSON.parse(savedGallery));
      if (savedContacts) setContactMessages(JSON.parse(savedContacts));
      if (savedHero) setHeroContent(JSON.parse(savedHero));
      if (savedCategories) setSiteCategories(JSON.parse(savedCategories));
      if (savedFeatures) setFeatures(JSON.parse(savedFeatures));
      if (savedTestimonials) setTestimonials(JSON.parse(savedTestimonials));

      setIsInitialized(true);
    };

    loadData();
  }, []);

  // Save to local storage (Sync)
  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('customers', JSON.stringify(customers));
    localStorage.setItem('quotes', JSON.stringify(quotes));
    localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
    localStorage.setItem('contactMessages', JSON.stringify(contactMessages));
    localStorage.setItem('heroContent', JSON.stringify(heroContent));
    localStorage.setItem('siteCategories', JSON.stringify(siteCategories));
    localStorage.setItem('features', JSON.stringify(features));
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
  }, [products, customers, quotes, galleryImages, contactMessages, heroContent, siteCategories, features, testimonials, isInitialized]);

  const addProduct = async (product: Product) => {
    const newProduct = { ...product, formattedPrice: getFormattedPrice(product.price) };
    setProducts([...products, newProduct]);
    if (supabase) await supabase.from('products').insert([newProduct]);
  };

  const updateProduct = async (updatedProduct: Product) => {
    const newProduct = { ...updatedProduct, formattedPrice: getFormattedPrice(updatedProduct.price) };
    setProducts(products.map(p => p.id === updatedProduct.id ? newProduct : p));
    if (supabase) await supabase.from('products').update(newProduct).eq('id', updatedProduct.id);
  };

  const deleteProduct = async (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    if (supabase) await supabase.from('products').delete().eq('id', id);
  };

  const addCustomer = async (customer: Customer) => {
    setCustomers([...customers, customer]);
    if (supabase) await supabase.from('customers').insert([customer]);
  };

  const updateCustomer = async (updatedCustomer: Customer) => {
    setCustomers(customers.map(c => c.id === updatedCustomer.id ? updatedCustomer : c));
    if (supabase) await supabase.from('customers').update(updatedCustomer).eq('id', updatedCustomer.id);
  };

  const deleteCustomer = async (id: string) => {
    setCustomers(customers.filter(c => c.id !== id));
    if (supabase) await supabase.from('customers').delete().eq('id', id);
  };

  const addQuote = async (quote: Quote) => {
    setQuotes([quote, ...quotes]);
    if (supabase) await supabase.from('quotes').insert([quote]);
  };

  const updateQuoteStatus = async (id: string, status: Quote['status']) => {
    setQuotes(quotes.map(q => q.id === id ? { ...q, status } : q));
    if (supabase) await supabase.from('quotes').update({ status }).eq('id', id);
  };

  const addGalleryImage = async (image: GalleryImage) => {
    setGalleryImages([image, ...galleryImages]);
    if (supabase) await supabase.from('gallery_images').insert([image]);
  };

  const deleteGalleryImage = async (id: string) => {
    setGalleryImages(galleryImages.filter(img => img.id !== id));
    if (supabase) await supabase.from('gallery_images').delete().eq('id', id);
  };

  const addContactMessage = async (message: ContactMessage) => {
    setContactMessages([message, ...contactMessages]);
    if (supabase) await supabase.from('contact_messages').insert([message]);
  };

  const updateContactMessageStatus = async (id: string, status: ContactMessage['status']) => {
    setContactMessages(contactMessages.map(m => m.id === id ? { ...m, status } : m));
    if (supabase) await supabase.from('contact_messages').update({ status }).eq('id', id);
  };

  const deleteContactMessage = async (id: string) => {
    setContactMessages(contactMessages.filter(m => m.id !== id));
    if (supabase) await supabase.from('contact_messages').delete().eq('id', id);
  };

  const updateHeroContent = (content: HeroContent) => {
    setHeroContent(content);
  };

  const updateSiteCategories = (categories: SiteCategory[]) => {
    setSiteCategories(categories);
  };

  const updateFeatures = (newFeatures: Feature[]) => {
    setFeatures(newFeatures);
  };

  const updateTestimonials = (newTestimonials: Testimonial[]) => {
    setTestimonials(newTestimonials);
  };

  const bulkUpdatePrices = async (percentage: number, type: 'increase' | 'decrease' | 'discount') => {
    const factor = type === 'increase' 
      ? 1 + percentage / 100 
      : 1 - percentage / 100;
    
    const updatedProducts = products.map(p => {
      const newPrice = Math.round(p.price * factor);
      return {
        ...p,
        price: newPrice,
        formattedPrice: getFormattedPrice(newPrice),
        originalPrice: type === 'discount' ? p.price : p.originalPrice
      };
    });

    setProducts(updatedProducts);
    if (supabase) {
        // Supabase bulk update logic would go here
    }
  };

  const bulkAddProducts = async (newProducts: Product[]) => {
    const productsWithFormat = newProducts.map(p => ({
        ...p,
        formattedPrice: getFormattedPrice(p.price)
    }));
    
    setProducts([...products, ...productsWithFormat]);

    if (supabase) {
        const { error } = await supabase.from('products').insert(productsWithFormat);
        if (error) console.error('Supabase bulk add error', error);
    }
  };

  return (
    <DataContext.Provider
      value={{
        products,
        customers,
        quotes,
        galleryImages,
        contactMessages,
        heroContent,
        siteCategories,
        features,
        testimonials,
        addProduct,
        updateProduct,
        deleteProduct,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addQuote,
        updateQuoteStatus,
        addGalleryImage,
        deleteGalleryImage,
        addContactMessage,
        updateContactMessageStatus,
        deleteContactMessage,
        updateHeroContent,
        updateSiteCategories,
        updateFeatures,
        updateTestimonials,
        getFormattedPrice,
        bulkUpdatePrices,
        bulkAddProducts
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
