'use client';

import { useState } from 'react';
import { useData, HeroContent, SiteCategory, Feature, Testimonial } from '@/context/DataContext';
import { Save, Plus, Trash2, Edit2, Image as ImageIcon, Layout, List, Star, MessageSquare } from 'lucide-react';
import Image from 'next/image';

export default function ContentAdminPage() {
  const { 
    heroContent, updateHeroContent,
    siteCategories, updateSiteCategories,
    features, updateFeatures,
    testimonials, updateTestimonials
  } = useData();

  const [activeTab, setActiveTab] = useState<'hero' | 'categories' | 'features' | 'testimonials'>('hero');

  // Hero State
  const [heroForm, setHeroForm] = useState<HeroContent>(heroContent);

  // Categories State
  const [editingCategory, setEditingCategory] = useState<SiteCategory | null>(null);
  const [newCategory, setNewCategory] = useState<Partial<SiteCategory>>({});

  // Features State
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
  const [newFeature, setNewFeature] = useState<Partial<Feature>>({});

  // Testimonials State
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({});

  // --- Hero Handlers ---
  const handleHeroSave = () => {
    updateHeroContent(heroForm);
    alert('Hero content updated!');
  };

  // --- Category Handlers ---
  const handleAddCategory = () => {
    if (!newCategory.title || !newCategory.image) return alert('Title and Image are required');
    const category: SiteCategory = {
      id: Date.now().toString(),
      title: newCategory.title,
      image: newCategory.image,
      description: newCategory.description || '',
      link: newCategory.link || '#'
    };
    updateSiteCategories([...siteCategories, category]);
    setNewCategory({});
  };

  const handleUpdateCategory = () => {
    if (!editingCategory) return;
    const updated = siteCategories.map(c => c.id === editingCategory.id ? editingCategory : c);
    updateSiteCategories(updated);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm('Are you sure?')) {
      updateSiteCategories(siteCategories.filter(c => c.id !== id));
    }
  };

  // --- Feature Handlers ---
  const handleAddFeature = () => {
    if (!newFeature.title) return alert('Title is required');
    const feature: Feature = {
      id: Date.now().toString(),
      title: newFeature.title,
      description: newFeature.description || '',
      icon: newFeature.icon || 'Star'
    };
    updateFeatures([...features, feature]);
    setNewFeature({});
  };

  const handleUpdateFeature = () => {
    if (!editingFeature) return;
    const updated = features.map(f => f.id === editingFeature.id ? editingFeature : f);
    updateFeatures(updated);
    setEditingFeature(null);
  };

  const handleDeleteFeature = (id: string) => {
    if (confirm('Are you sure?')) {
      updateFeatures(features.filter(f => f.id !== id));
    }
  };

  // --- Testimonial Handlers ---
  const handleAddTestimonial = () => {
    if (!newTestimonial.author || !newTestimonial.text) return alert('Author and Text are required');
    const testimonial: Testimonial = {
      id: Date.now().toString(),
      author: newTestimonial.author,
      text: newTestimonial.text,
      role: newTestimonial.role || ''
    };
    updateTestimonials([...testimonials, testimonial]);
    setNewTestimonial({});
  };

  const handleUpdateTestimonial = () => {
    if (!editingTestimonial) return;
    const updated = testimonials.map(t => t.id === editingTestimonial.id ? editingTestimonial : t);
    updateTestimonials(updated);
    setEditingTestimonial(null);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure?')) {
      updateTestimonials(testimonials.filter(t => t.id !== id));
    }
  };

  // Helper for image upload (simulated with base64)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Site Content Management</h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('hero')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'hero' ? 'border-b-2 border-pink-600 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <div className="flex items-center gap-2"><Layout size={18} /> Hero Section</div>
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'categories' ? 'border-b-2 border-pink-600 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <div className="flex items-center gap-2"><List size={18} /> Categories</div>
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'features' ? 'border-b-2 border-pink-600 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <div className="flex items-center gap-2"><Star size={18} /> Why Choose Us</div>
        </button>
        <button
          onClick={() => setActiveTab('testimonials')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'testimonials' ? 'border-b-2 border-pink-600 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <div className="flex items-center gap-2"><MessageSquare size={18} /> Testimonials</div>
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        
        {/* HERO TAB */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Main Title</label>
                <input
                  type="text"
                  value={heroForm.title}
                  onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Est. Year</label>
                <input
                  type="text"
                  value={heroForm.estYear}
                  onChange={(e) => setHeroForm({ ...heroForm, estYear: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div className="col-span-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <textarea
                  value={heroForm.subtitle}
                  onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg h-24"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Main Image</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                    <Image src={heroForm.mainImage} alt="Main" fill className="object-cover" />
                  </div>
                  <input type="file" onChange={(e) => handleImageUpload(e, (val) => setHeroForm({ ...heroForm, mainImage: val }))} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Image</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                    <Image src={heroForm.secondaryImage} alt="Secondary" fill className="object-cover" />
                  </div>
                  <input type="file" onChange={(e) => handleImageUpload(e, (val) => setHeroForm({ ...heroForm, secondaryImage: val }))} />
                </div>
              </div>
            </div>
            <button onClick={handleHeroSave} className="bg-pink-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-700">
              <Save size={20} /> Save Changes
            </button>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="space-y-8">
            {/* Add New */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold mb-4">Add New Category</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  placeholder="Title"
                  value={newCategory.title || ''}
                  onChange={(e) => setNewCategory({ ...newCategory, title: e.target.value })}
                  className="px-4 py-2 border rounded-lg"
                />
                <input
                  placeholder="Description"
                  value={newCategory.description || ''}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  className="px-4 py-2 border rounded-lg"
                />
                <div className="flex items-center gap-2">
                    <input type="file" onChange={(e) => handleImageUpload(e, (val) => setNewCategory({ ...newCategory, image: val }))} className="text-sm" />
                </div>
              </div>
              <button onClick={handleAddCategory} className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                <Plus size={16} /> Add Category
              </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {siteCategories.map((cat) => (
                <div key={cat.id} className="border rounded-lg p-4 flex gap-4 items-start">
                  <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={cat.image} alt={cat.title} fill className="object-cover" />
                  </div>
                  <div className="flex-grow">
                    {editingCategory?.id === cat.id ? (
                      <div className="space-y-2">
                        <input value={editingCategory.title} onChange={(e) => setEditingCategory({...editingCategory, title: e.target.value})} className="w-full border p-1 rounded" />
                        <input value={editingCategory.description} onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})} className="w-full border p-1 rounded" />
                        <div className="flex gap-2">
                            <button onClick={handleUpdateCategory} className="text-xs bg-green-600 text-white px-2 py-1 rounded">Save</button>
                            <button onClick={() => setEditingCategory(null)} className="text-xs bg-gray-400 text-white px-2 py-1 rounded">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h4 className="font-bold">{cat.title}</h4>
                        <p className="text-sm text-gray-500">{cat.description}</p>
                      </>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => setEditingCategory(cat)} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Edit2 size={16} /></button>
                    <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-600 hover:bg-red-50 p-1 rounded"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FEATURES TAB */}
        {activeTab === 'features' && (
          <div className="space-y-8">
             {/* Add New */}
             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold mb-4">Add New Feature</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Title"
                  value={newFeature.title || ''}
                  onChange={(e) => setNewFeature({ ...newFeature, title: e.target.value })}
                  className="px-4 py-2 border rounded-lg"
                />
                <select 
                    value={newFeature.icon || 'Star'} 
                    onChange={(e) => setNewFeature({ ...newFeature, icon: e.target.value })}
                    className="px-4 py-2 border rounded-lg"
                >
                    <option value="Star">Star</option>
                    <option value="Gift">Gift</option>
                    <option value="Truck">Truck</option>
                    <option value="Package">Package</option>
                </select>
                <textarea
                  placeholder="Description"
                  value={newFeature.description || ''}
                  onChange={(e) => setNewFeature({ ...newFeature, description: e.target.value })}
                  className="px-4 py-2 border rounded-lg col-span-full"
                />
              </div>
              <button onClick={handleAddFeature} className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                <Plus size={16} /> Add Feature
              </button>
            </div>

            {/* List */}
            <div className="space-y-4">
              {features.map((feat) => (
                <div key={feat.id} className="border rounded-lg p-4 flex gap-4 items-start">
                  <div className="flex-grow">
                    {editingFeature?.id === feat.id ? (
                      <div className="space-y-2">
                        <input value={editingFeature.title} onChange={(e) => setEditingFeature({...editingFeature, title: e.target.value})} className="w-full border p-1 rounded" />
                        <textarea value={editingFeature.description} onChange={(e) => setEditingFeature({...editingFeature, description: e.target.value})} className="w-full border p-1 rounded" />
                        <div className="flex gap-2">
                            <button onClick={handleUpdateFeature} className="text-xs bg-green-600 text-white px-2 py-1 rounded">Save</button>
                            <button onClick={() => setEditingFeature(null)} className="text-xs bg-gray-400 text-white px-2 py-1 rounded">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">{feat.title}</span>
                            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500">{feat.icon}</span>
                        </div>
                        <p className="text-sm text-gray-500">{feat.description}</p>
                      </>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => setEditingFeature(feat)} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Edit2 size={16} /></button>
                    <button onClick={() => handleDeleteFeature(feat.id)} className="text-red-600 hover:bg-red-50 p-1 rounded"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div className="space-y-8">
             {/* Add New */}
             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold mb-4">Add New Testimonial</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Author"
                  value={newTestimonial.author || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })}
                  className="px-4 py-2 border rounded-lg"
                />
                <input
                  placeholder="Role (e.g. Verified Buyer)"
                  value={newTestimonial.role || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                  className="px-4 py-2 border rounded-lg"
                />
                <textarea
                  placeholder="Testimonial Text"
                  value={newTestimonial.text || ''}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })}
                  className="px-4 py-2 border rounded-lg col-span-full"
                />
              </div>
              <button onClick={handleAddTestimonial} className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                <Plus size={16} /> Add Testimonial
              </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="border rounded-lg p-4">
                    {editingTestimonial?.id === t.id ? (
                      <div className="space-y-2">
                        <input value={editingTestimonial.author} onChange={(e) => setEditingTestimonial({...editingTestimonial, author: e.target.value})} className="w-full border p-1 rounded" />
                        <input value={editingTestimonial.role} onChange={(e) => setEditingTestimonial({...editingTestimonial, role: e.target.value})} className="w-full border p-1 rounded" />
                        <textarea value={editingTestimonial.text} onChange={(e) => setEditingTestimonial({...editingTestimonial, text: e.target.value})} className="w-full border p-1 rounded" />
                        <div className="flex gap-2">
                            <button onClick={handleUpdateTestimonial} className="text-xs bg-green-600 text-white px-2 py-1 rounded">Save</button>
                            <button onClick={() => setEditingTestimonial(null)} className="text-xs bg-gray-400 text-white px-2 py-1 rounded">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <div className="absolute top-0 right-0 flex gap-1">
                            <button onClick={() => setEditingTestimonial(t)} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteTestimonial(t.id)} className="text-red-600 hover:bg-red-50 p-1 rounded"><Trash2 size={14} /></button>
                        </div>
                        <p className="italic text-gray-600 mb-2">"{t.text}"</p>
                        <h4 className="font-bold text-sm">{t.author}</h4>
                        <p className="text-xs text-gray-400 uppercase">{t.role}</p>
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
