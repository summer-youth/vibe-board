"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { HeroSection } from "@/widgets/hero-section";
import { GoogleLoginButton } from "@/features/auth";
import { useUserStore } from "@/entities/user";

export function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useUserStore();
  
  // 이미 로그인된 경우 대시보드로 리다이렉트
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);
  
  const handleExploreBoards = () => {
    router.push('/dashboard');
  };
  
  // 로딩 중이면 로딩 표시
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">로딩 중...</div>
      </div>
    );
  }
  
  return (
    <HeroSection 
      onExploreBoards={handleExploreBoards}
      loginButton={<GoogleLoginButton />}
    />
  );
}
