"use client";

import { useState, useEffect, useRef } from 'react';
import { useUserStore } from "@/entities/user";
import { LogoutButton } from "@/features/auth";

interface BoardHeaderProps {
  onBackClick: () => void;
  onSaveClick: () => void;
  onShareClick: () => void;
  onUpdateBoardInfo?: (name: string, description: string) => void;
  boardName?: string;
  boardDescription?: string;
}

export function BoardHeader({ 
  onBackClick, 
  onSaveClick, 
  onShareClick,
  onUpdateBoardInfo,
  boardName = '',
  boardDescription = '',
}: BoardHeaderProps) {
  const { user } = useUserStore();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [tempName, setTempName] = useState(boardName);
  const [tempDescription, setTempDescription] = useState(boardDescription);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const descriptionInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempName(boardName);
  }, [boardName]);

  useEffect(() => {
    setTempDescription(boardDescription);
  }, [boardDescription]);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    if (isEditingDescription && descriptionInputRef.current) {
      descriptionInputRef.current.focus();
      descriptionInputRef.current.select();
    }
  }, [isEditingDescription]);

  const handleTitleSave = () => {
    setIsEditingTitle(false);
    if (tempName.trim() && tempName !== boardName && onUpdateBoardInfo) {
      onUpdateBoardInfo(tempName.trim(), boardDescription);
    } else {
      setTempName(boardName);
    }
  };

  const handleDescriptionSave = () => {
    setIsEditingDescription(false);
    if (tempDescription !== boardDescription && onUpdateBoardInfo) {
      onUpdateBoardInfo(boardName, tempDescription.trim());
    } else {
      setTempDescription(boardDescription);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      setTempName(boardName);
      setIsEditingTitle(false);
    }
  };

  const handleDescriptionKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleDescriptionSave();
    } else if (e.key === 'Escape') {
      setTempDescription(boardDescription);
      setIsEditingDescription(false);
    }
  };
  
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-4 py-3">
        {/* 상단 라인 */}
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={onBackClick}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors text-sm"
          >
            ← 대시보드로 돌아가기
          </button>

          <div className="flex items-center space-x-3">
            {user && (
              <span className="text-sm text-gray-600">
                {user.user_metadata?.name || user.email}
              </span>
            )}
            <button 
              onClick={onSaveClick}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors"
              title="자동 저장됩니다"
            >
              💾 저장됨
            </button>
            <button 
              onClick={onShareClick}
              className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              공유
            </button>
            <LogoutButton />
          </div>
        </div>

        {/* 보드 정보 라인 */}
        <div className="flex items-start space-x-3">
          <div className="flex-1">
            {/* 타이틀 */}
            {isEditingTitle ? (
              <input
                ref={titleInputRef}
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={handleTitleKeyDown}
                className="text-2xl font-bold text-gray-900 bg-blue-50 border-2 border-blue-400 rounded px-2 py-1 w-full focus:outline-none"
                maxLength={100}
              />
            ) : (
              <h1 
                onClick={() => setIsEditingTitle(true)}
                className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors inline-flex items-center group"
                title="클릭하여 수정"
              >
                {boardName || '제목 없음'}
                <span className="ml-2 text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  ✏️
                </span>
              </h1>
            )}

            {/* 디스크립션 */}
            {isEditingDescription ? (
              <input
                ref={descriptionInputRef}
                type="text"
                value={tempDescription}
                onChange={(e) => setTempDescription(e.target.value)}
                onBlur={handleDescriptionSave}
                onKeyDown={handleDescriptionKeyDown}
                placeholder="설명을 입력하세요..."
                className="mt-1 text-sm text-gray-600 bg-blue-50 border-2 border-blue-400 rounded px-2 py-1 w-full focus:outline-none"
                maxLength={200}
              />
            ) : (
              <p 
                onClick={() => setIsEditingDescription(true)}
                className="mt-1 text-sm text-gray-600 cursor-pointer hover:text-blue-600 transition-colors inline-flex items-center group"
                title="클릭하여 수정"
              >
                {boardDescription || '설명 추가하기'}
                <span className="ml-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  ✏️
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
