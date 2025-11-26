'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { CheckCircle, Download, Send } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useData } from '@/context/DataContext';

function CorporateGiftingContent() {
  const searchParams = useSearchParams();
  const productInterest = searchParams.get('product');
  const { addQuote, addCustomer } = useData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const customerId = Date.now().toString();
    
    // Add customer first
    const customer = {
      id: customerId,
      name: formData.get('contactPerson') as string,
      email: formData.get('email') as string,
      company: formData.get('companyName') as string,
      status: 'Active' as const,
      tier: 'bronze' as const,
      joinedAt: new Date().toISOString()
    };
    
    await addCustomer(customer);
    
    // Add quote
    const quote = {
      id: 'q' + Date.now(),
      customerId: customerId,
      items: productInterest ? [{ productId: 'custom', quantity: 1, unitPrice: 0 }] : [],
      totalAmount: 0,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      notes: `Budget: ${formData.get('budget')}\nRequirements: ${formData.get('requirements')}${productInterest ? '\nInterested Product: ' + productInterest : ''}`,
      phone: formData.get('phone') as string
    };
    
    await addQuote(quote as any);
    
    setSubmitMessage('Quote request submitted successfully! We will contact you within 24 hours.');
    setIsSubmitting(false);
    
    // Reset form
    e.currentTarget.reset();
    
    // Clear message after 5 seconds
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-white text-deep-charcoal font-sans">
      <Header />

      {/* Hero Banner */}
      <div className="relative h-[500px] bg-deep-charcoal text-white flex items-center justify-center">
        <div className="absolute inset-0 opacity-60">
            <img src="/corporate-gifting-BNR_1_1600x.jpg.jpeg" alt="Corporate Gifting" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4">
          <h1 className="text-5xl font-serif font-bold mb-6">Corporate Gifting Redefined</h1>
          <p className="text-xl text-gray-200 mb-8">Elevate your business relationships with our premium, customized gifting solutions.</p>
          <button className="bg-soft-gold text-deep-charcoal px-8 py-3 font-semibold hover:bg-white transition-colors">
            Get a Quote
          </button>
        </div>
      </div>

      {/* Process Steps */}
      <Section title="How It Works" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { step: '01', title: 'Consultation', desc: 'Discuss your requirements and budget with our experts.' },
            { step: '02', title: 'Curation', desc: 'We curate bespoke options tailored to your brand.' },
            { step: '03', title: 'Branding', desc: 'Add your logo and custom messaging to the gifts.' },
            { step: '04', title: 'Delivery', desc: 'Hassle-free shipping to multiple addresses globally.' },
          ].map((item, index) => (
            <div key={index} className="relative p-6 border border-blush-beige rounded-lg">
              <span className="text-6xl font-serif text-blush-beige/50 absolute top-4 right-4">{item.step}</span>
              <h3 className="text-xl font-bold mb-2 relative z-10">{item.title}</h3>
              <p className="text-gray-600 relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Bulk Sets Showcase */}
      <Section title="Popular Corporate Sets" className="bg-cream-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: 'The Executive Desk', image: '/SytaraSpaceBlackGiftBoxA_8a5e535f-4d85-471b-9e49-f2173d40dfa6.jpg.jpeg' },
                { title: 'Wellness Retreat', image: '/SELF_CARE_HAMPER_BY_MASABA_1.jpg.jpeg' },
                { title: 'Gourmet Delight', image: '/The_Luxury_Food_Trunk_1451774_1.png.jpeg' }
            ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm group">
                    <div className="h-64 overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6 text-center">
                        <h3 className="font-serif font-bold text-xl mb-2">{item.title}</h3>
                        <button className="text-soft-gold font-medium hover:underline">View Details</button>
                    </div>
                </div>
            ))}
        </div>
        <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 border border-deep-charcoal px-6 py-3 hover:bg-deep-charcoal hover:text-white transition-colors">
                <Download size={20} /> Download Catalogue
            </button>
        </div>
      </Section>

      {/* Quote Form */}
      <Section className="bg-deep-charcoal text-white py-20">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Request a Custom Quote</h2>
                <p className="text-gray-400">Fill out the form below and our team will get back to you within 24 hours.</p>
            </div>
            
            <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" name="companyName" required placeholder="Company Name" className="bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white placeholder-gray-400" />
                <input type="text" name="contactPerson" required placeholder="Contact Person" className="bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white placeholder-gray-400" />
                <input type="email" name="email" required placeholder="Email Address" className="bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white placeholder-gray-400" />
                <input type="tel" name="phone" required placeholder="Phone Number" className="bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white placeholder-gray-400" />
                
                {productInterest && (
                  <div className="md:col-span-2">
                    <label className="block text-sm text-soft-gold mb-2">Interested Product</label>
                    <input 
                      type="text" 
                      value={productInterest} 
                      readOnly 
                      className="w-full bg-white/10 border border-soft-gold p-4 rounded focus:outline-none text-white font-bold" 
                    />
                  </div>
                )}

                <div className="md:col-span-2">
                    <select name="budget" required className="w-full bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white">
                        <option value="" className="bg-deep-charcoal">Select Budget Range</option>
                        <option value="500-1000" className="bg-deep-charcoal">₹500 - ₹1000 per unit</option>
                        <option value="1000-2500" className="bg-deep-charcoal">₹1000 - ₹2500 per unit</option>
                        <option value="2500+" className="bg-deep-charcoal">₹2500+ per unit</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <textarea name="requirements" required rows={4} placeholder="Tell us about your requirements..." className="w-full bg-white/10 border border-white/20 p-4 rounded focus:outline-none focus:border-soft-gold text-white placeholder-gray-400"></textarea>
                </div>
                <div className="md:col-span-2 text-center">
                    <button type="submit" disabled={isSubmitting} className="bg-soft-gold text-deep-charcoal px-10 py-4 font-bold hover:bg-white transition-colors inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        <Send size={20} /> {isSubmitting ? 'Submitting...' : 'Submit Request'}
                    </button>
                    {submitMessage && (
                      <p className="mt-4 text-green-400 font-medium">{submitMessage}</p>
                    )}
                </div>
            </form>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

export default function CorporateGiftingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-cream-white">Loading...</div>}>
      <CorporateGiftingContent />
    </Suspense>
  );
}
