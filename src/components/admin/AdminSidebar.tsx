'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, Users, FileText, Home, LogOut, Image, MessageSquare, Edit } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const AdminSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    if (supabase) {
        await supabase.auth.signOut();
        router.push('/admin/login');
    }
  };

  const links = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/gallery', label: 'Gallery', icon: Image },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/quotes', label: 'Quotes', icon: FileText },
    { href: '/admin/contacts', label: 'Contact Messages', icon: MessageSquare },
    { href: '/admin/content', label: 'Site Content', icon: Edit },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex-shrink-0">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-2xl font-bold text-pink-500">Admin Panel</h2>
        <p className="text-gray-400 text-sm">B2B Management</p>
      </div>
      <nav className="mt-6 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-pink-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          );
        })}
        <div className="pt-6 mt-6 border-t border-gray-800 space-y-2">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors text-left"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
            >
              <Home size={20} />
              <span>Back to Site</span>
            </Link>
        </div>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
