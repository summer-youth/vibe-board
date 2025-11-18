"use client";

import { useRef } from 'react';
import { NoteColor } from '@/shared/types';

interface BoardSidebarProps {
  onAddNote: () => void;
  onAddImage: (file: File) => void;
  onColorSelect: (color: string) => void;
  selectedColor?: NoteColor;
}

const COLORS: { name: NoteColor; className: string }[] = [
  { name: 'yellow', className: 'bg-yellow-200' },
  { name: 'pink', className: 'bg-pink-200' },
  { name: 'green', className: 'bg-green-200' },
  { name: 'blue', className: 'bg-blue-200' },
  { name: 'purple', className: 'bg-purple-200' },
  { name: 'orange', className: 'bg-orange-200' },
];

export function BoardSidebar({ 
  onAddNote, 
  onAddImage, 
  onColorSelect,
  selectedColor = 'yellow' 
}: BoardSidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleDragStart = (e: React.DragEvent, color: NoteColor) => {
    console.log('🎨 드래그 시작:', color);
    e.dataTransfer.setData('color', color);
    e.dataTransfer.setData('type', 'note');
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onAddImage(file);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex-shrink-0">
      <div className="p-4 h-full overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">🛠️ 도구</h2>
        
        <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
          <h3 className="text-sm font-medium text-blue-900 mb-2">💡 사용법</h3>
          <p className="text-xs text-blue-700">
            색상 팔레트를 드래그해서 캔버스로 옮기면 포스트잇이 생성됩니다!
          </p>
        </div>

        <div className="mb-6">
          <button 
            onClick={handleImageClick}
            className="w-full p-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-md hover:shadow-lg flex items-center justify-center"
          >
            <span className="mr-2 text-xl">🖼️</span> 이미지 업로드
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            색상 팔레트
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {COLORS.map((color) => (
              <div
                key={color.name}
                draggable
                onDragStart={(e) => handleDragStart(e, color.name)}
                onClick={() => onColorSelect(color.name)}
                className={`aspect-square ${color.className} rounded-lg cursor-grab active:cursor-grabbing hover:ring-2 hover:ring-offset-1 hover:ring-blue-400 transition-all flex items-center justify-center ${
                  selectedColor === color.name ? 'ring-2 ring-offset-1 ring-blue-600' : ''
                }`}
                title={`${color.name} 드래그하여 추가`}
              >
                <span className="text-xl">📝</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500 text-center">
            선택: <span className="font-medium capitalize">{selectedColor}</span>
          </p>
        </div>

        <div className="mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
          <h3 className="text-xs font-medium text-green-900 mb-2">⌨️ 단축키</h3>
          <ul className="text-xs text-green-700 space-y-1">
            <li>• 더블클릭: 편집</li>
            <li>• Del/Backspace: 삭제</li>
            <li>• 드래그: 이동</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
