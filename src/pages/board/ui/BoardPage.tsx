"use client";
import { useEffect, useState, useMemo } from 'react';
import { useRouter, useParams } from "next/navigation";
import { BoardHeader } from "@/widgets/header";
import { BoardSidebar } from "@/widgets/sidebar";
import { BoardCanvas } from "@/widgets/board-canvas";
import { withAuth } from "@/shared/hoc";
import { useUserStore } from "@/entities/user";
import { useElementStore } from "@/entities/element";
import { 
  fetchBoard, 
  updateBoard,
  EditBoardModal 
} from "@/features/board";
import {
  fetchElements,
  createElement,
  updateElement,
  deleteElement,
  bringElementToFront,
  uploadImage,
  validateImageFile,
} from "@/features/content";
import { Board, NoteColor, CreateElementInput, BoardElement } from "@/shared/types";

function BoardPageComponent() {
  const router = useRouter();
  const params = useParams();
  const boardId = Number(params?.boardId);
  
  const { user } = useUserStore();
  const { 
    elements, 
    selectedElementId,
    setElements, 
    addElement,
    updateElement: updateElementInStore,
    removeElement,
    setSelectedElement,
    setLoading,
    clearElements,
  } = useElementStore();
  
  const [board, setBoard] = useState<Board | null>(null);
  const [isLoadingBoard, setIsLoadingBoard] = useState(true);
  const [selectedColor, setSelectedColor] = useState<NoteColor>('yellow');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // 보드 정보 로드
  useEffect(() => {
    if (!boardId) return;
    
    const loadBoard = async () => {
      setIsLoadingBoard(true);
      const { board: fetchedBoard, error } = await fetchBoard(boardId);
      
      if (error || !fetchedBoard) {
        console.error('보드 로딩 실패:', error);
        router.push('/dashboard');
        return;
      }
      
      setBoard(fetchedBoard);
      setIsLoadingBoard(false);
    };
    
    loadBoard();
  }, [boardId, router]);

  // 보드 요소들 로드
  useEffect(() => {
    if (!boardId) return;
    
    const loadElements = async () => {
      setLoading(true);
      const { elements: fetchedElements, error } = await fetchElements(boardId);
      
      if (error) {
        console.error('요소 로딩 실패:', error);
      } else if (fetchedElements) {
        setElements(fetchedElements);
      }
    };
    
    loadElements();
    
    return () => {
      clearElements();
    };
  }, [boardId, setElements, setLoading, clearElements]);

  // 최대 Z-index 계산
  const maxZIndex = useMemo(() => {
    return elements.length > 0 
      ? Math.max(...elements.map(e => e.z_index)) 
      : 0;
  }, [elements]);
  
  // 뒤로가기
  const handleBackClick = () => {
    router.push('/dashboard');
  };
  
  // 보드 저장 (자동 저장되므로 메시지만 표시)
  const handleSaveClick = () => {
    alert('모든 변경사항이 자동으로 저장됩니다!');
  };
  
  // 보드 공유 (TODO)
  const handleShareClick = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('보드 링크가 복사되었습니다!\n(현재는 본인만 접근 가능)');
  };

  // 보드 정보 인라인 수정 (자동 저장)
  const handleBoardInfoUpdate = async (name: string, description: string) => {
    if (!boardId) return;

    const input = {
      name,
      description: description || undefined,
    };

    const { board: updatedBoard, error } = await updateBoard(boardId, input);
    
    if (error) {
      console.error('보드 정보 업데이트 실패:', error);
      alert('보드 정보 업데이트에 실패했습니다.');
    } else if (updatedBoard) {
      setBoard(updatedBoard);
    }
  };

  // 보드 정보 모달 수정 (레거시)
  const handleBoardUpdate = async (boardId: number, input: { name?: string; description?: string }) => {
    const { board: updatedBoard, error } = await updateBoard(boardId, input);
    
    if (error) {
      throw error;
    }
    
    if (updatedBoard) {
      setBoard(updatedBoard);
    }
  };
  
  // 포스트잇 추가 (버튼 클릭)
  const handleAddNote = async () => {
    if (!user || !boardId) return;

    const input: CreateElementInput = {
      board_id: boardId,
      type: 'note',
      content: '',
      position: { 
        x: Math.random() * 300 + 100, 
        y: Math.random() * 200 + 100 
      },
      size: { width: 200, height: 200 },
      color: selectedColor,
    };

    const { element, error } = await createElement(user.id, input);
    
    if (error) {
      console.error('포스트잇 생성 실패:', error);
      alert('포스트잇 생성에 실패했습니다.');
    } else if (element) {
      addElement(element);
    }
  };

  // 포스트잇 드롭으로 추가 (자동 저장)
  const handleDropNote = async (color: NoteColor, x: number, y: number) => {
    if (!user || !boardId) return;

    console.log('📝 포스트잇 드롭! 자동 저장 시작...', { color, x, y });

    // 임시 ID로 Optimistic update (즉시 UI에 표시)
    const tempElement: BoardElement = {
      id: Date.now(), // 임시 ID
      board_id: boardId,
      user_id: user.id,
      type: 'note',
      content: '',
      position: { x, y },
      size: { width: 200, height: 200 },
      color,
      z_index: elements.length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 즉시 UI에 표시 (Optimistic)
    addElement(tempElement);

    const input: CreateElementInput = {
      board_id: boardId,
      type: 'note',
      content: '',
      position: { x, y },
      size: { width: 200, height: 200 },
      color,
    };

    // DB에 실제 저장
    const { element, error } = await createElement(user.id, input);
    
    if (error) {
      console.error('❌ 포스트잇 저장 실패:', error);
      // Optimistic update 롤백
      removeElement(tempElement.id);
      alert('포스트잇 생성에 실패했습니다.');
    } else if (element) {
      console.log('✅ 포스트잇 저장 완료! ID:', element.id);
      // 임시 요소를 실제 요소로 교체
      removeElement(tempElement.id);
      addElement(element);
    }
  };
  
  // 이미지 추가 (파일 업로드)
  const handleAddImage = async (file: File) => {
    if (!user || !boardId) return;

    // 이미지 파일 검증
    const validation = validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    console.log('🖼️ 이미지 업로드 시작...', file.name);

    try {
      // 1. Supabase Storage에 업로드
      const { url, error: uploadError } = await uploadImage(file, user.id);
      
      if (uploadError || !url) {
        console.error('❌ 이미지 업로드 실패:', uploadError);
        alert('이미지 업로드에 실패했습니다.');
        return;
      }

      console.log('✅ 이미지 업로드 완료:', url);

      // 2. 이미지 크기 계산 (실제 이미지 로드하여 비율 계산)
      const img = new Image();
      img.src = URL.createObjectURL(file);
      
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      // 캔버스 크기에 맞게 조정 (최대 400px)
      const maxSize = 400;
      let width = img.width;
      let height = img.height;
      
      if (width > maxSize || height > maxSize) {
        const ratio = Math.min(maxSize / width, maxSize / height);
        width = width * ratio;
        height = height * ratio;
      }

      URL.revokeObjectURL(img.src);

      // 3. DB에 이미지 요소 생성
      const input: CreateElementInput = {
        board_id: boardId,
        type: 'image',
        content: url, // 이미지 URL을 content에 저장
        position: { x: 100, y: 100 }, // 기본 위치
        size: { width: Math.round(width), height: Math.round(height) },
      };

      const { element, error } = await createElement(user.id, input);
      
      if (error) {
        console.error('❌ 이미지 요소 생성 실패:', error);
        alert('이미지 추가에 실패했습니다.');
      } else if (element) {
        console.log('✅ 이미지 요소 생성 완료:', element);
        addElement(element);
      }
    } catch (error) {
      console.error('❌ 이미지 추가 중 오류:', error);
      alert('이미지 추가 중 오류가 발생했습니다.');
    }
  };
  
  // 색상 선택
  const handleColorSelect = (color: string) => {
    setSelectedColor(color as NoteColor);
  };

  // 요소 업데이트
  const handleUpdateElement = async (elementId: number, updates: Partial<BoardElement>) => {
    // Optimistic update
    updateElementInStore(elementId, updates);
    
    const { error } = await updateElement(elementId, updates);
    
    if (error) {
      console.error('요소 업데이트 실패:', error);
      // TODO: 롤백 로직
    }
  };

  // 요소 삭제
  const handleDeleteElement = async (elementId: number) => {
    // Optimistic update
    removeElement(elementId);
    
    const { success, error } = await deleteElement(elementId);
    
    if (error || !success) {
      console.error('요소 삭제 실패:', error);
      // TODO: 롤백 로직
    }
  };

  // 요소 앞으로 가져오기
  const handleBringToFront = async (elementId: number) => {
    const newZIndex = maxZIndex + 1;
    
    // Optimistic update
    updateElementInStore(elementId, { z_index: newZIndex });
    setSelectedElement(elementId);
    
    const { error } = await bringElementToFront(elementId, maxZIndex);
    
    if (error) {
      console.error('Z-index 업데이트 실패:', error);
    }
  };

  // 캔버스 클릭 (선택 해제)
  const handleCanvasClick = () => {
    setSelectedElement(null);
  };

  if (isLoadingBoard || !board) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-gray-600">로딩 중...</div>
      </div>
    );
  }
  
  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col overflow-hidden">
      <BoardHeader 
        onBackClick={handleBackClick}
        onSaveClick={handleSaveClick}
        onShareClick={handleShareClick}
        onUpdateBoardInfo={handleBoardInfoUpdate}
        boardName={board.name}
        boardDescription={board.description}
      />
      
      <div className="flex flex-1 overflow-hidden min-h-0">
        <BoardSidebar 
          onAddNote={handleAddNote}
          onAddImage={handleAddImage}
          onColorSelect={handleColorSelect}
          selectedColor={selectedColor}
        />
        
        <div className="flex-1 overflow-hidden">
          <BoardCanvas 
            elements={elements}
            selectedElementId={selectedElementId}
            onUpdateElement={handleUpdateElement}
            onDeleteElement={handleDeleteElement}
            onBringToFront={handleBringToFront}
            onCanvasClick={handleCanvasClick}
            onDropNote={handleDropNote}
          />
        </div>
      </div>

      {/* 보드 편집 모달 */}
      <EditBoardModal
        board={board}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleBoardUpdate}
      />
    </div>
  );
}

export const BoardPage = withAuth(BoardPageComponent);
