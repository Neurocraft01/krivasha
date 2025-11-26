'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Loader2 } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = async () => {
      // If on login page, no need to check auth immediately, but we might want to redirect if ALREADY logged in.
      // For simplicity, let's just allow rendering login page.
      if (pathname === '/admin/login') {
        setIsLoading(false);
        return;
      }

      if (!supabase) {
        // Fallback for dev without supabase
        setIsLoading(false);
        setIsAuthenticated(true); 
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.replace('/admin/login');
      } else {
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
      </div>
    );
  }

  // If on login page, render just the children (the login form)
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // If not authenticated (and not on login page - though the effect should have redirected), don't render content
  if (!isAuthenticated && pathname !== '/admin/login') {
     return null; 
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
