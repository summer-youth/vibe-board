"use client";

import { useState } from 'react';

interface StarButtonProps {
  boardId: number;
  isStarred: boolean;
  onToggle: (boardId: number, currentStarred: boolean) => Promise<void>;
  className?: string;
}

export function StarButton({ boardId, isStarred, onToggle, className = "" }: StarButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    try {
      await onToggle(boardId, isStarred);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`p-1 rounded hover:bg-gray-100 transition-colors ${
        isLoading ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      title={isStarred ? '즐겨찾기 해제' : '즐겨찾기 추가'}
    >
      {isStarred ? '⭐' : '☆'}
    </button>
  );
}

