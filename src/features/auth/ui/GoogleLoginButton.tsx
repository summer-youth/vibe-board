"use client";

import { useState } from 'react';
import { signInWithGoogle } from '../api';

interface GoogleLoginButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function GoogleLoginButton({ 
  className = "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors",
  children = "Google로 시작하기"
}: GoogleLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
      // 리다이렉트가 자동으로 발생하므로 여기서는 추가 처리 불필요
    } catch (error) {
      console.error('로그인 에러:', error);
      setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handleLogin}
      disabled={isLoading}
      className={`${className} ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? '로그인 중...' : children}
    </button>
  );
}

