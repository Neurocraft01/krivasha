'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useData } from '@/context/DataContext';

export default function ContactPage() {
  const { addContactMessage } = useData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setResponseMsg(data.message || 'Message sent successfully!');
        
        // Save to DataContext
        if (data.data) {
          await addContactMessage(data.data);
        }
        
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setResponseMsg(data.error || 'Something went wrong.');
      }
    } catch (error) {
      setStatus('error');
      setResponseMsg('Failed to send message.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream-white text-deep-charcoal">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <div className="bg-deep-charcoal text-cream-white py-20 text-center">
            <h1 className="text-5xl font-serif font-bold mb-4">Contact Us</h1>
            <p className="text-xl font-light text-gray-300">We'd love to hear from you.</p>
        </div>

        <div className="container mx-auto px-4 py-16 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-16">
                {/* Contact Info */}
                <div>
                    <h2 className="text-3xl font-serif font-bold mb-8">Get in Touch</h2>
                    <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                        Whether you have a question about our products, corporate gifting, or just want to say hello, we're here to help.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-soft-gold/20 p-4 rounded-full text-deep-charcoal">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Visit Us</h3>
                                <p className="text-gray-600">123 Gifting Lane, Creative Hub,<br/>Mumbai, Maharashtra 400001</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-soft-gold/20 p-4 rounded-full text-deep-charcoal">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Email Us</h3>
                                <p className="text-gray-600">hello@krivasha.com</p>
                                <p className="text-gray-600">corporate@krivasha.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-soft-gold/20 p-4 rounded-full text-deep-charcoal">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Call Us</h3>
                                <p className="text-gray-600">+91 98765 43210</p>
                                <p className="text-gray-600">Mon - Sat, 10am - 7pm</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12">
                        <a 
                            href="https://wa.me/919876543210" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-green-600 text-white px-8 py-4 font-bold rounded-none hover:bg-green-700 transition-colors"
                        >
                            <MessageCircle size={24} /> Chat on WhatsApp
                        </a>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-8 md:p-12 shadow-sm border border-blush-beige">
                    <h2 className="text-2xl font-serif font-bold mb-6">Send a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-deep-charcoal mb-2 uppercase tracking-wider">Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-soft-gold bg-gray-50"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-deep-charcoal mb-2 uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-soft-gold bg-gray-50"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-deep-charcoal mb-2 uppercase tracking-wider">Subject</label>
                            <input
                                type="text"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-soft-gold bg-gray-50"
                                placeholder="Inquiry about..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-deep-charcoal mb-2 uppercase tracking-wider">Message</label>
                            <textarea
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-soft-gold bg-gray-50 h-32"
                                placeholder="How can we help you?"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-deep-charcoal text-white py-4 font-bold hover:bg-soft-gold hover:text-deep-charcoal transition-colors disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest"
                        >
                            {status === 'loading' ? 'Sending...' : 'Send Message'}
                            {!status && <Send size={18} />}
                        </button>

                        {status === 'success' && (
                            <div className="flex items-center gap-2 text-green-800 bg-green-50 p-4 border border-green-200">
                                <CheckCircle size={20} />
                                <p>{responseMsg}</p>
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="flex items-center gap-2 text-red-800 bg-red-50 p-4 border border-red-200">
                                <AlertCircle size={20} />
                                <p>{responseMsg}</p>
                            </div>
                        )}
                    </form>
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-20 h-96 bg-gray-200 w-full relative">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                        <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                        <p className="text-xl font-medium">Google Map Placeholder</p>
                        <p className="text-sm">Embed Google Maps iframe here</p>
                    </div>
                </div>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
