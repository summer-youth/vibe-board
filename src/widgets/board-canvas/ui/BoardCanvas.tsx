"use client";

import { useState } from 'react';
import { BoardElement, NoteColor } from '@/shared/types';
import { StickyNote, ImageElement } from '@/features/content';

interface BoardCanvasProps {
  elements: BoardElement[];
  selectedElementId: number | null;
  onUpdateElement: (elementId: number, updates: Partial<BoardElement>) => void;
  onDeleteElement: (elementId: number) => void;
  onBringToFront: (elementId: number) => void;
  onCanvasClick: () => void;
  onDropNote: (color: NoteColor, x: number, y: number) => void;
}

export function BoardCanvas({ 
  elements,
  selectedElementId,
  onUpdateElement,
  onDeleteElement,
  onBringToFront,
  onCanvasClick,
  onDropNote,
}: BoardCanvasProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const color = e.dataTransfer.getData('color') as NoteColor;
    const type = e.dataTransfer.getData('type');

    if (type === 'note' && color) {
      // 캔버스 내부의 상대 좌표 계산
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left - 100; // 포스트잇 중앙이 마우스 위치가 되도록
      const y = e.clientY - rect.top - 100;

      onDropNote(color, Math.max(0, x), Math.max(0, y));
    }
  };

  return (
    <div 
      className={`w-full h-full relative overflow-auto bg-gray-50 transition-colors ${
        isDragOver ? 'bg-blue-50 ring-2 ring-inset ring-blue-300' : ''
      }`}
      onClick={onCanvasClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* 드래그 오버 안내 */}
      {isDragOver && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
          <div className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg text-lg font-semibold">
            여기에 놓으세요! 📝
          </div>
        </div>
      )}

      {/* 요소들 (포스트잇 & 이미지) */}
      <div className="relative w-full h-full" style={{ minHeight: '2000px', minWidth: '2000px' }}>
        {elements.map((element) => {
          if (element.type === 'note') {
            return (
              <StickyNote
                key={element.id}
                element={element}
                onUpdate={onUpdateElement}
                onDelete={onDeleteElement}
                onBringToFront={onBringToFront}
                isSelected={element.id === selectedElementId}
              />
            );
          } else if (element.type === 'image') {
            return (
              <ImageElement
                key={element.id}
                element={element}
                onUpdate={onUpdateElement}
                onDelete={onDeleteElement}
                onBringToFront={onBringToFront}
                isSelected={element.id === selectedElementId}
              />
            );
          }
          return null;
        })}

        {/* 빈 상태 메시지 */}
        {elements.length === 0 && !isDragOver && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-gray-400">
              <p className="text-xl mb-2">📝 빈 캔버스</p>
              <p className="text-sm mb-1">왼쪽 사이드바에서 색상을 선택하고</p>
              <p className="text-sm">여기로 드래그해서 포스트잇을 추가하세요</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
