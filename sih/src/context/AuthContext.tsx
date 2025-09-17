'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {- Toaster, toast } from 'sonner';

// Define the shape of the user object and the auth context
type UserRole = 'admin' | 'teacher' | 'student';
interface User {
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => void;
  logout: () => void;
  loading: boolean;
}

// Create the context with a default undefined value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define credentials based on the PRD
const credentials: Record<string, { pass: string; role: UserRole }> = {
  'admin@example.com': { pass: 'password', role: 'admin' },
  'teacher@example.com': { pass: 'password', role: 'teacher' },
  'student@example.com': { pass: 'password', role: 'student' },
};

// Create the AuthProvider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // To handle initial auth state check
  const router = useRouter();

  useEffect(() => {
    // Mock checking for a logged-in user in session storage
    try {
      const storedUser = sessionStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from session storage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, pass: string) => {
    const lowerEmail = email.toLowerCase();
    const userCredentials = credentials[lowerEmail];

    if (userCredentials && userCredentials.pass === pass) {
      const userData: User = { email: lowerEmail, role: userCredentials.role };
      sessionStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      toast.success('Login successful!');
      // Redirect to the appropriate dashboard
      router.push(`/${userCredentials.role}/dashboard`);
    } else {
      toast.error('Invalid email or password.');
    }
  };

  const logout = () => {
    sessionStorage.removeItem('user');
    setUser(null);
    toast.info('You have been logged out.');
    router.push('/'); // Redirect to login page
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Create a custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
