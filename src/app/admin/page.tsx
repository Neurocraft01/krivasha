'use client';

import { useData } from '@/context/DataContext';
import { Package, Users, FileText, DollarSign, MessageSquare } from 'lucide-react';

export default function AdminDashboard() {
  const { products, customers, quotes, contactMessages } = useData();

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      label: 'Total Customers',
      value: customers.length,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      label: 'Active Quotes',
      value: quotes.filter(q => q.status === 'pending').length,
      icon: FileText,
      color: 'bg-yellow-500',
    },
    {
      label: 'New Messages',
      value: contactMessages.filter(m => m.status === 'new').length,
      icon: MessageSquare,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={`${stat.color} p-4 rounded-lg text-white`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Quotes</h2>
          <div className="space-y-4">
            {quotes.slice(0, 5).map((quote) => (
              <div key={quote.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Quote #{quote.id.slice(0, 8)}</p>
                  <p className="text-sm text-gray-500">{new Date(quote.createdAt).toLocaleDateString('en-GB')}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize
                  ${quote.status === 'approved' ? 'bg-green-100 text-green-800' : 
                    quote.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                    'bg-yellow-100 text-yellow-800'}`}>
                  {quote.status}
                </span>
              </div>
            ))}
            {quotes.length === 0 && <p className="text-gray-500">No quotes found.</p>}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Customers</h2>
          <div className="space-y-4">
            {customers.slice(0, 5).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-500">{customer.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{customer.company}</p>
                  <p className="text-xs text-gray-500">{customer.tier} Tier</p>
                </div>
              </div>
            ))}
             {customers.length === 0 && <p className="text-gray-500">No customers found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
