"use client";

interface HeroSectionProps {
  onExploreBoards: () => void;
  loginButton: React.ReactNode;
}

export function HeroSection({ onExploreBoards, loginButton }: HeroSectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          🎨 Vibe Board
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          아이디어를 실시간으로 공유하고 함께 발전시키는 미니멀리스트 온라인 화이트보드
        </p>
        <div className="space-x-4">
          {loginButton}
          <button 
            onClick={onExploreBoards}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            보드 둘러보기
          </button>
        </div>
      </div>
    </div>
  );
}

