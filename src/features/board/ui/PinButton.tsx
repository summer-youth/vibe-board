"use client";

import { useState } from 'react';

interface PinButtonProps {
  boardId: number;
  isPinned: boolean;
  onToggle: (boardId: number, currentPinned: boolean) => Promise<void>;
  className?: string;
}

export function PinButton({ boardId, isPinned, onToggle, className = "" }: PinButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    try {
      await onToggle(boardId, isPinned);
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
      title={isPinned ? '고정 해제' : '상단 고정'}
    >
      {isPinned ? '📌' : '📍'}
    </button>
  );
}

