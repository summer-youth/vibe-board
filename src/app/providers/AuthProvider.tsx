"use client";

import { useEffect } from 'react';
import { supabase } from '@/shared/lib/supabase/client';
import { useUserStore } from '@/entities/user';
import { User } from '@/shared/types';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { setUser, setLoading, clearUser } = useUserStore();

  useEffect(() => {
    // 초기 세션 체크
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email!,
            user_metadata: session.user.user_metadata,
          } as User);
        } else {
          clearUser();
        }
      } catch (error) {
        console.error('초기 인증 체크 실패:', error);
        clearUser();
      }
    };

    initAuth();

    // Auth 상태 변경 리스너
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth 상태 변경:', event);
        
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email!,
            user_metadata: session.user.user_metadata,
          } as User);
        } else {
          clearUser();
        }
      }
    );

    // Cleanup
    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setLoading, clearUser]);

  return <>{children}</>;
}

