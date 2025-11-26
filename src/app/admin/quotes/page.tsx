'use client';

import { useState } from 'react';
import { useData, Quote } from '@/context/DataContext';
import { Search, Eye, Check, X as XIcon } from 'lucide-react';

export default function QuotesPage() {
  const { quotes, updateQuoteStatus, customers, products } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const getCustomerName = (customerId: string) => {
    return customers.find(c => c.id === customerId)?.name || 'Unknown Customer';
  };

  const getProductName = (productId: string) => {
    return products.find(p => p.id === productId)?.name || 'Unknown Product';
  };

  const filteredQuotes = quotes.filter(q => 
    q.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getCustomerName(q.customerId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Quotes</h1>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search quotes..."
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
              <th className="px-6 py-4 font-semibold text-gray-700">Quote ID</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Customer</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Date</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Total</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredQuotes.map((quote) => (
              <tr key={quote.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-mono text-sm text-gray-600">#{quote.id.slice(0, 8)}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{getCustomerName(quote.customerId)}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(quote.createdAt).toLocaleDateString('en-GB')}</td>
                <td className="px-6 py-4 font-medium text-gray-900">${quote.totalAmount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize
                    ${quote.status === 'approved' ? 'bg-green-100 text-green-800' : 
                      quote.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                      'bg-yellow-100 text-yellow-800'}`}>
                    {quote.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setSelectedQuote(quote)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                    {quote.status === 'pending' && (
                      <>
                        <button
                          onClick={() => updateQuoteStatus(quote.id, 'approved')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Approve"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => updateQuoteStatus(quote.id, 'rejected')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Reject"
                        >
                          <XIcon size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedQuote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedQuote(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <XIcon size={24} />
            </button>
            
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Quote Details</h2>
              <p className="text-gray-500">#{selectedQuote.id}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Customer Info</h3>
                <p className="font-medium text-gray-900">{getCustomerName(selectedQuote.customerId)}</p>
                <p className="text-gray-600">{customers.find(c => c.id === selectedQuote.customerId)?.email}</p>
                <p className="text-gray-600">{customers.find(c => c.id === selectedQuote.customerId)?.company}</p>
                {customers.find(c => c.id === selectedQuote.customerId)?.phone && <p className="text-gray-600">Phone: {customers.find(c => c.id === selectedQuote.customerId)?.phone}</p>}
              </div>
              <div className="text-right">
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Quote Info</h3>
                <p className="text-gray-600">Date: {new Date(selectedQuote.createdAt).toLocaleDateString('en-GB')}</p>
                <p className="text-gray-600">Status: <span className="capitalize font-medium">{selectedQuote.status}</span></p>
              </div>
            </div>



            <div className="border rounded-lg overflow-hidden mb-6">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-gray-700">Product</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 text-right">Quantity</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 text-right">Unit Price</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {selectedQuote.items.map((item: any, index: number) => (
                    <tr key={index}>
                      <td className="px-4 py-3 text-gray-900">{getProductName(item.productId)}</td>
                      <td className="px-4 py-3 text-right text-gray-600">{item.quantity}</td>
                      <td className="px-4 py-3 text-right text-gray-600">${item.unitPrice}</td>
                      <td className="px-4 py-3 text-right font-medium text-gray-900">${item.quantity * item.unitPrice}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50 border-t">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-right font-bold text-gray-900">Total Amount</td>
                    <td className="px-4 py-3 text-right font-bold text-pink-600">${selectedQuote.totalAmount}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {selectedQuote.status === 'pending' && (
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    updateQuoteStatus(selectedQuote.id, 'rejected');
                    setSelectedQuote(null);
                  }}
                  className="px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Reject Quote
                </button>
                <button
                  onClick={() => {
                    updateQuoteStatus(selectedQuote.id, 'approved');
                    setSelectedQuote(null);
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Approve Quote
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
