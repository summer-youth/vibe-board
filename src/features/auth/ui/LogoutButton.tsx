"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from '../api';
import { useUserStore } from '@/entities/user';

interface LogoutButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function LogoutButton({ 
  className = "px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors",
  children = "로그아웃"
}: LogoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const clearUser = useUserStore((state) => state.clearUser);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await signOut();
      clearUser();
      router.push('/');
    } catch (error) {
      console.error('로그아웃 에러:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handleLogout}
      disabled={isLoading}
      className={`${className} ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? '로그아웃 중...' : children}
    </button>
  );
}

