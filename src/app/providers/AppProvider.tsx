'use client';

import { ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
} 