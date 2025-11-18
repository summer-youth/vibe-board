"use client";

import { useState, useEffect, useRef } from 'react';
import Draggable, { DraggableEvent, DraggableData } from 'react-draggable';
import { BoardElement, Position } from '@/shared/types';

interface ImageElementProps {
  element: BoardElement;
  onUpdate: (elementId: number, updates: Partial<BoardElement>) => void;
  onDelete: (elementId: number) => void;
  onBringToFront: (elementId: number) => void;
  isSelected: boolean;
}

export function ImageElement({ 
  element, 
  onUpdate, 
  onDelete,
  onBringToFront,
  isSelected 
}: ImageElementProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isResizing, setIsResizing] = useState(false);
  const nodeRef = useRef<HTMLDivElement>(null);
  const resizeStartRef = useRef<{ width: number; height: number; startX: number; startY: number } | null>(null);

  const handleDragStop = (e: DraggableEvent, data: DraggableData) => {
    const newPosition: Position = { x: data.x, y: data.y };
    if (newPosition.x !== element.position.x || newPosition.y !== element.position.y) {
      onUpdate(element.id, { position: newPosition });
    }
  };

  const handleDelete = (e: KeyboardEvent) => {
    if (isSelected && (e.key === 'Delete' || e.key === 'Backspace')) {
      e.preventDefault();
      onDelete(element.id);
    }
  };

  // 리사이즈 시작
  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);
    resizeStartRef.current = {
      width: element.size.width,
      height: element.size.height,
      startX: e.clientX,
      startY: e.clientY,
    };
  };

  // 리사이즈 중
  useEffect(() => {
    if (!isResizing || !resizeStartRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!resizeStartRef.current) return;

      const deltaX = e.clientX - resizeStartRef.current.startX;
      const deltaY = e.clientY - resizeStartRef.current.startY;

      // 비율 유지하면서 크기 조정
      const ratio = resizeStartRef.current.width / resizeStartRef.current.height;
      let newWidth = resizeStartRef.current.width + deltaX;
      let newHeight = resizeStartRef.current.height + deltaY;

      // 최소/최대 크기 제한
      newWidth = Math.max(100, Math.min(800, newWidth));
      newHeight = Math.max(100, Math.min(800, newHeight));

      // 비율 유지 (더 큰 변화에 맞춤)
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        newHeight = newWidth / ratio;
      } else {
        newWidth = newHeight * ratio;
      }

      onUpdate(element.id, {
        size: { width: Math.round(newWidth), height: Math.round(newHeight) },
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      resizeStartRef.current = null;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, element.id, onUpdate]);

  useEffect(() => {
    document.addEventListener('keydown', handleDelete);
    return () => {
      document.removeEventListener('keydown', handleDelete);
    };
  }, [isSelected]);

  return (
    <Draggable
      nodeRef={nodeRef}
      position={element.position}
      onStop={handleDragStop}
      handle=".handle"
      disabled={isResizing}
    >
      <div
        ref={nodeRef}
        className={`absolute rounded-lg shadow-lg overflow-hidden
                    ${isResizing ? 'cursor-nwse-resize' : 'cursor-grab handle'}
                    ${isSelected ? 'ring-4 ring-blue-500' : 'ring-1 ring-gray-200'}`}
        style={{
          width: element.size.width,
          height: element.size.height,
          zIndex: element.z_index,
        }}
        onClick={(e) => {
          e.stopPropagation();
          onBringToFront(element.id);
        }}
      >
        {/* 로딩 상태 */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="text-gray-400 text-sm">이미지 로딩 중...</div>
          </div>
        )}

        {/* 이미지 */}
        <img
          src={element.content}
          alt="Board image"
          className="w-full h-full object-cover pointer-events-none"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            console.error('이미지 로드 실패:', element.content);
          }}
        />

        {/* 선택 시 컨트롤 버튼들 */}
        {isSelected && (
          <>
            {/* 삭제 버튼 */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(element.id);
              }}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg transition-colors z-10"
              title="삭제 (Del 또는 Backspace)"
            >
              ✕
            </button>

            {/* 리사이즈 핸들 (우하단) */}
            <div
              onMouseDown={handleResizeStart}
              className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 hover:bg-blue-600 cursor-nwse-resize z-10 flex items-center justify-center text-white text-xs shadow-lg rounded-tl-lg"
              title="드래그하여 크기 조절"
            >
              ⤡
            </div>

            {/* 크기 표시 */}
            <div className="absolute bottom-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
              {element.size.width} × {element.size.height}
            </div>
          </>
        )}
      </div>
    </Draggable>
  );
}

