"use client";
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from "@/widgets/dashboard-header";
import { BoardGrid } from "@/widgets/board-grid";
import { withAuth } from "@/shared/hoc";
import { useUserStore } from "@/entities/user";
import { useBoardStore } from "@/entities/board";
import { 
  fetchBoards, 
  createBoard,
  toggleBoardStar, 
  toggleBoardPin,
  deleteBoard,
  CreateBoardModal,
  sortBoards
} from "@/features/board";
import { CreateBoardInput } from "@/shared/types";

function DashboardPageComponent() {
  const router = useRouter();
  const { user } = useUserStore();
  const { boards, isLoading, setBoards, addBoard, updateBoard, setLoading, setError } = useBoardStore();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // 보드 목록 불러오기
  useEffect(() => {
    if (!user) return;
    
    const loadBoards = async () => {
      setLoading(true);
      const { boards: fetchedBoards, error } = await fetchBoards(user.id);
      
      if (error) {
        console.error('보드 로딩 실패:', error);
        setError('보드를 불러오는데 실패했습니다.');
      } else if (fetchedBoards) {
        setBoards(fetchedBoards);
      }
    };
    
    loadBoards();
  }, [user, setBoards, setLoading, setError]);
  
  // 정렬된 보드 목록
  const sortedBoards = useMemo(() => {
    return sortBoards(boards);
  }, [boards]);
  
  // 보드 생성 핸들러
  const handleCreateBoard = () => {
    setIsCreateModalOpen(true);
  };
  
  // 보드 생성 (실제 DB 저장)
  const handleBoardCreate = async (input: CreateBoardInput) => {
    if (!user) {
      throw new Error('로그인이 필요합니다.');
    }

    const { board, error } = await createBoard(user.id, input);
    
    if (error) {
      console.error('보드 생성 실패:', error);
      throw error;
    }
    
    if (board) {
      // Zustand store에 새 보드 추가
      addBoard(board);
      console.log('✅ 보드 생성 성공:', board);
    }
  };
  
  // 보드 열기 핸들러
  const handleOpenBoard = (boardId: number) => {
    router.push(`/board/${boardId}`);
  };
  
  // Star 토글 핸들러
  const handleToggleStar = async (boardId: number, currentStarred: boolean) => {
    // Optimistic update
    updateBoard(boardId, { is_starred: !currentStarred });
    
    const { board, error } = await toggleBoardStar(boardId, currentStarred);
    
    if (error) {
      // 실패 시 롤백
      updateBoard(boardId, { is_starred: currentStarred });
      console.error('Star 토글 실패:', error);
    } else if (board) {
      // 서버 응답으로 업데이트
      updateBoard(boardId, { is_starred: board.is_starred });
    }
  };
  
  // Pin 토글 핸들러
  const handleTogglePin = async (boardId: number, currentPinned: boolean) => {
    // Optimistic update
    updateBoard(boardId, { is_pinned: !currentPinned });
    
    const { board, error } = await toggleBoardPin(boardId, currentPinned);
    
    if (error) {
      // 실패 시 롤백
      updateBoard(boardId, { is_pinned: currentPinned });
      console.error('Pin 토글 실패:', error);
    } else if (board) {
      // 서버 응답으로 업데이트
      updateBoard(boardId, { is_pinned: board.is_pinned });
    }
  };

  // 보드 삭제 핸들러 (소프트 삭제)
  const handleDeleteBoard = async (boardId: number) => {
    const { success, error } = await deleteBoard(boardId);
    
    if (error || !success) {
      console.error('보드 삭제 실패:', error);
      throw new Error('보드 삭제에 실패했습니다.');
    }
    
    console.log('✅ 보드 삭제 완료, UI 업데이트 중...');
    
    // UI에서 제거 (is_deleted = true인 보드는 자동으로 필터링됨)
    if (user?.id) {
      const { boards: fetchedBoards } = await fetchBoards(user.id);
      if (fetchedBoards) {
        setBoards(fetchedBoards);
        console.log('✅ UI 업데이트 완료');
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader />
        <BoardGrid 
          boards={sortedBoards}
          onCreateBoard={handleCreateBoard}
          onOpenBoard={handleOpenBoard}
          onToggleStar={handleToggleStar}
          onTogglePin={handleTogglePin}
          onDeleteBoard={handleDeleteBoard}
          isLoading={isLoading}
        />
      </div>

      {/* 보드 생성 모달 */}
      <CreateBoardModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleBoardCreate}
      />
    </div>
  );
}

export const DashboardPage = withAuth(DashboardPageComponent);
