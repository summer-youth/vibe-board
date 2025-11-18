"use client";

import { useState } from 'react';
import { DeleteConfirmModal } from './DeleteConfirmModal';

interface DeleteButtonProps {
  boardId: number;
  boardName: string;
  onDelete: (boardId: number) => Promise<void>;
  className?: string;
}

export function DeleteButton({ boardId, boardName, onDelete, className = "" }: DeleteButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 부모 클릭 이벤트 방지
    setIsModalOpen(true);
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      console.log('🔹 DeleteButton: 삭제 시작', { boardId, boardName });
      await onDelete(boardId);
      console.log('🔹 DeleteButton: 삭제 완료');
      setIsModalOpen(false);
    } catch (error) {
      console.error('🔹 DeleteButton: 삭제 중 오류 발생:', error);
      alert(`보드 삭제에 실패했습니다.\n\n오류: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`p-1.5 rounded hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        title="보드 삭제"
      >
        {isLoading ? (
          <span className="text-gray-400">⏳</span>
        ) : (
          <span className="text-red-600 hover:text-red-700">🗑️</span>
        )}
      </button>

      <DeleteConfirmModal
        isOpen={isModalOpen}
        boardName={boardName}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </>
  );
}

