"use client";

import { useState, useRef, useEffect } from 'react';
import Draggable, { DraggableEvent, DraggableData } from 'react-draggable';
import { BoardElement, Position } from '@/shared/types';

interface StickyNoteProps {
  element: BoardElement;
  onUpdate: (elementId: number, updates: Partial<BoardElement>) => void;
  onDelete: (elementId: number) => void;
  onBringToFront: (elementId: number) => void;
  isSelected: boolean;
}

const COLOR_MAP = {
  yellow: 'bg-yellow-200',
  pink: 'bg-pink-200',
  green: 'bg-green-200',
  blue: 'bg-blue-200',
  purple: 'bg-purple-200',
  orange: 'bg-orange-200',
};

export function StickyNote({ 
  element, 
  onUpdate, 
  onDelete,
  onBringToFront,
  isSelected 
}: StickyNoteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(element.content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null); // React 19 호환을 위한 nodeRef

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  const handleDragStop = (e: DraggableEvent, data: DraggableData) => {
    const newPosition: Position = {
      x: data.x,
      y: data.y,
    };
    onUpdate(element.id, { position: newPosition });
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
    onBringToFront(element.id);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (content !== element.content) {
      onUpdate(element.id, { content });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setContent(element.content);
      setIsEditing(false);
    }
    // Shift + Enter는 줄바꿈, Enter만 누르면 저장
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
  };

  const handleMouseDown = () => {
    onBringToFront(element.id);
  };

  const bgColor = COLOR_MAP[element.color as keyof typeof COLOR_MAP] || COLOR_MAP.yellow;

  return (
    <Draggable
      nodeRef={nodeRef}
      position={{ x: element.position.x, y: element.position.y }}
      onStop={handleDragStop}
      handle=".drag-handle"
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className={`absolute ${bgColor} rounded-lg shadow-lg p-4 cursor-move ${
          isSelected ? 'ring-2 ring-blue-500' : ''
        }`}
        style={{
          width: element.size.width,
          height: element.size.height,
          zIndex: element.z_index,
        }}
        onMouseDown={handleMouseDown}
      >
        {/* 드래그 핸들 & 삭제 버튼 */}
        <div className="drag-handle flex items-center justify-between mb-2">
          <div className="text-xs text-gray-600 cursor-move">☰</div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(element.id);
            }}
            className="text-xs text-gray-600 hover:text-red-600 transition-colors"
            title="삭제"
          >
            ✕
          </button>
        </div>

        {/* 내용 */}
        {isEditing ? (
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-full h-[calc(100%-40px)] resize-none bg-transparent border-none focus:outline-none text-gray-900 text-sm"
            placeholder="내용을 입력하세요..."
          />
        ) : (
          <div
            onDoubleClick={handleDoubleClick}
            className="w-full h-[calc(100%-40px)] overflow-y-auto text-gray-900 text-sm whitespace-pre-wrap break-words cursor-text"
          >
            {content || '더블클릭하여 편집'}
          </div>
        )}
      </div>
    </Draggable>
  );
}

