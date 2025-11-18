"use client";

import { useUserStore } from "@/entities/user";
import { LogoutButton } from "@/features/auth";

export function DashboardHeader() {
  const { user } = useUserStore();
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            📊 내 대시보드
          </h1>
          {user && (
            <p className="text-sm text-gray-500 mt-1">
              {user.user_metadata?.name || user.email}님 환영합니다!
            </p>
          )}
        </div>
        <LogoutButton />
      </div>
      <p className="text-gray-600">
        내가 만든 보드들을 관리하고 새로운 보드를 만들어보세요.
      </p>
    </div>
  );
}
