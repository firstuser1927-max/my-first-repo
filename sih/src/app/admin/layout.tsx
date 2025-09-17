'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error("You must be logged in to view this page.");
        router.push('/');
      } else if (user.role !== 'admin') {
        toast.warning("You are not authorized to view this page.");
        router.push(`/${user.role}/dashboard`);
      }
    }
  }, [user, loading, router]);

  // Render a loading state while checking authentication
  if (loading || !user || user.role !== 'admin') {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Loading & Verifying Access...</p>
        </div>
    );
  }

  // Render the layout if authentication and authorization are successful
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center space-x-6">
            <Link href="/admin/dashboard" className="text-xl font-bold">
              AMS Admin
            </Link>
            <Link href="/admin/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Dashboard</Link>
            <Link href="/admin/users" className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Manage Users</Link>
            <Link href="/admin/fees" className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Fees</Link>
            <Link href="/admin/reports" className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Reports</Link>
          </div>
          <div className="flex items-center space-x-4">
             <span className="text-sm text-gray-600 dark:text-gray-300">Welcome, {user.email}</span>
             <Button variant="outline" onClick={logout}>Logout</Button>
          </div>
        </nav>
      </header>
      <main className="flex-grow container mx-auto p-6">
        {children}
      </main>
    </div>
  );
}
