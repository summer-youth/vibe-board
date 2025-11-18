"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/entities/user';

/**
 * 인증이 필요한 페이지를 보호하는 HOC
 */
export function withAuth<P extends object>(Component: React.ComponentType<P>) {
  return function ProtectedRoute(props: P) {
    const router = useRouter();
    const { isAuthenticated, isLoading } = useUserStore();

    useEffect(() => {
      if (!isLoading && !isAuthenticated) {
        router.push('/');
      }
    }, [isAuthenticated, isLoading, router]);

    // 로딩 중
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-xl text-gray-600">로딩 중...</div>
        </div>
      );
    }

    // 인증되지 않음
    if (!isAuthenticated) {
      return null;
    }

    // 인증됨
    return <Component {...props} />;
  };
}

