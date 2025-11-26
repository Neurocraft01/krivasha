"use client";

import { useState, useEffect } from 'react';
import { useData, Product } from '@/context/DataContext';
import { Plus, Edit, Trash2, Search, X, MoreVertical, Upload, Image as ImageIcon, Percent } from 'lucide-react';
import Image from 'next/image';
import { supabase } from '@/lib/supabaseClient';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct, bulkUpdatePrices, bulkAddProducts } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkPriceModalOpen, setIsBulkPriceModalOpen] = useState(false);
  const [isBulkAddModalOpen, setIsBulkAddModalOpen] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);

  // Bulk Price State
  const [bulkPriceConfig, setBulkPriceConfig] = useState<{ percentage: number; type: 'increase' | 'decrease' | 'discount' }>({
    percentage: 0,
    type: 'discount'
  });

  // Bulk Add State
  const [publicImages, setPublicImages] = useState<string[]>([]);
  const [bulkProducts, setBulkProducts] = useState<Partial<Product>[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
    description: '',
    stock: 100,
  });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!e.target.files || e.target.files.length === 0) {
        throw new Error('You must select an image to upload.');
      }

      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      if (!supabase) throw new Error("Supabase client not initialized");

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
      
      setFormData({ ...formData, image: data.publicUrl });
    } catch (error: any) {
      alert('Error uploading image: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData: Product = {
      id: editingProduct ? editingProduct.id : Date.now().toString(),
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      image: formData.image,
      description: formData.description,
      stock: formData.stock,
      rating: editingProduct ? editingProduct.rating : 0,
      reviews: editingProduct ? editingProduct.reviews : 0,
      formattedPrice: '', // Will be calculated by context
    };

    if (editingProduct) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    closeModal();
  };

  const handleBulkPriceUpdate = async () => {
    await bulkUpdatePrices(bulkPriceConfig.percentage, bulkPriceConfig.type);
    setIsBulkPriceModalOpen(false);
  };

  const fetchPublicImages = async () => {
    const res = await fetch('/api/images');
    const data = await res.json();
    if (data.images) {
      setPublicImages(data.images);
      // Auto-generate draft products from images
      const drafts = data.images.map((img: string) => ({
        name: img.split('/').pop()?.split('.')[0].replace(/[-_]/g, ' ') || 'New Product',
        price: 0,
        category: 'Uncategorized',
        image: img,
        description: '',
        stock: 100,
        rating: 0,
        reviews: 0
      }));
      setBulkProducts(drafts);
    }
  };

  const handleBulkAdd = async () => {
    const validProducts = bulkProducts.filter(p => p.price && p.price > 0).map(p => ({
        ...p,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        category: p.category || 'Uncategorized',
    })) as Product[];
    
    if (validProducts.length > 0) {
        await bulkAddProducts(validProducts);
        setIsBulkAddModalOpen(false);
    } else {
        alert('Please set a price for at least one product.');
    }
  };

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        category: product.category || '',
        image: product.image,
        description: product.description || '',
        stock: product.stock ?? 0,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        category: '',
        image: '/placeholder.jpg',
        description: '',
        stock: 100,
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <div className="flex gap-2">
            <button
                onClick={() => setIsBulkPriceModalOpen(true)}
                className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors"
            >
                <Percent size={20} />
                Bulk Price
            </button>
            <button
                onClick={() => {
                    setIsBulkAddModalOpen(true);
                    fetchPublicImages();
                }}
                className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors"
            >
                <Upload size={20} />
                Bulk Add
            </button>
            <button
            onClick={() => openModal()}
            className="bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-700 transition-colors"
            >
            <Plus size={20} />
            Add Product
            </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">Product</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Category</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Price</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 relative rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                        <span className="font-medium text-gray-900 block">{product.name}</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                            <span className="text-xs text-gray-500 line-through mr-2">₹{product.originalPrice}</span>
                        )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{product.category}</td>
                <td className="px-6 py-4 font-medium text-gray-900">${product.price}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    (product.stock || 0) > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openModal(product)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bulk Price Modal */}
      {isBulkPriceModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-md p-6 relative">
                <button onClick={() => setIsBulkPriceModalOpen(false)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
                <h2 className="text-2xl font-bold mb-6">Bulk Price Update</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
                        <select
                            value={bulkPriceConfig.type}
                            onChange={(e) => setBulkPriceConfig({ ...bulkPriceConfig, type: e.target.value as any })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                        >
                            <option value="increase">Increase Price</option>
                            <option value="decrease">Decrease Price</option>
                            <option value="discount">Apply Discount</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Percentage (%)</label>
                        <input
                            type="number"
                            value={bulkPriceConfig.percentage}
                            onChange={(e) => setBulkPriceConfig({ ...bulkPriceConfig, percentage: Number(e.target.value) })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                        />
                    </div>
                    <button onClick={handleBulkPriceUpdate} className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700">
                        Apply to All Products
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Bulk Add Modal */}
      {isBulkAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-4xl p-6 relative max-h-[90vh] overflow-y-auto">
                <button onClick={() => setIsBulkAddModalOpen(false)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
                <h2 className="text-2xl font-bold mb-6">Bulk Add from Images</h2>
                <p className="text-gray-500 mb-4">Found {publicImages.length} images in /public folder. Set prices to add them.</p>
                
                <div className="space-y-4">
                    {bulkProducts.map((draft, idx) => (
                        <div key={idx} className="flex gap-4 items-center border p-4 rounded-lg">
                            <div className="w-16 h-16 relative bg-gray-100 rounded">
                                <Image src={draft.image!} alt="Draft" fill className="object-cover" />
                            </div>
                            <div className="flex-1 grid grid-cols-3 gap-4">
                                <input 
                                    type="text" 
                                    value={draft.name} 
                                    onChange={(e) => {
                                        const newDrafts = [...bulkProducts];
                                        newDrafts[idx].name = e.target.value;
                                        setBulkProducts(newDrafts);
                                    }}
                                    className="border rounded px-2 py-1"
                                    placeholder="Name"
                                />
                                <input 
                                    type="number" 
                                    value={draft.price} 
                                    onChange={(e) => {
                                        const newDrafts = [...bulkProducts];
                                        newDrafts[idx].price = Number(e.target.value);
                                        setBulkProducts(newDrafts);
                                    }}
                                    className="border rounded px-2 py-1"
                                    placeholder="Price"
                                />
                                <input 
                                    type="text" 
                                    value={draft.category} 
                                    onChange={(e) => {
                                        const newDrafts = [...bulkProducts];
                                        newDrafts[idx].category = e.target.value;
                                        setBulkProducts(newDrafts);
                                    }}
                                    className="border rounded px-2 py-1"
                                    placeholder="Category"
                                />
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 flex justify-end">
                    <button onClick={handleBulkAdd} className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700">
                        Add Valid Products
                    </button>
                </div>
            </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 relative">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6">
              {editingProduct ? 'Edit Product' : 'Add Product'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                  <div className="flex items-center gap-4">
                    {formData.image && (
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border">
                            <Image src={formData.image} alt="Preview" fill className="object-cover" />
                        </div>
                    )}
                    <div className="flex-1">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={uploading}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                        />
                        {uploading && <p className="text-xs text-pink-600 mt-1">Uploading...</p>}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 h-24"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="inStock"
                  checked={formData.stock > 0}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.checked ? 100 : 0 })}
                  className="w-4 h-4 text-pink-600 rounded focus:ring-pink-500"
                />
                <label htmlFor="inStock" className="text-sm font-medium text-gray-700">In Stock</label>
              </div>
              <button
                type="submit"
                className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
              >
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
