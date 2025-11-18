"use client";

import { Board } from '@/shared/types';
import { StarButton, PinButton, DeleteButton } from '@/features/board';

interface BoardGridProps {
  boards: Board[];
  onCreateBoard: () => void;
  onOpenBoard: (boardId: number) => void;
  onToggleStar: (boardId: number, currentStarred: boolean) => Promise<void>;
  onTogglePin: (boardId: number, currentPinned: boolean) => Promise<void>;
  onDeleteBoard: (boardId: number) => Promise<void>;
  isLoading?: boolean;
}

export function BoardGrid({ 
  boards, 
  onCreateBoard, 
  onOpenBoard,
  onToggleStar,
  onTogglePin,
  onDeleteBoard,
  isLoading = false 
}: BoardGridProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    });
  };

  const getBoardColor = (index: number) => {
    const colors = [
      { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-900', button: 'bg-blue-600 hover:bg-blue-700' },
      { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-900', button: 'bg-green-600 hover:bg-green-700' },
      { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-900', button: 'bg-purple-600 hover:bg-purple-700' },
      { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-900', button: 'bg-pink-600 hover:bg-pink-700' },
      { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-900', button: 'bg-orange-600 hover:bg-orange-700' },
    ];
    return colors[index % colors.length];
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">로딩 중...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 새 보드 만들기 카드 */}
        <button
          onClick={onCreateBoard}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer"
        >
          <div className="text-4xl mb-4">➕</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">새 보드 만들기</h3>
          <p className="text-gray-600">새로운 아이디어를 위한 보드를 생성하세요</p>
        </button>
        
        {/* 보드 카드들 */}
        {boards.map((board, index) => {
          const color = getBoardColor(index);
          return (
            <div 
              key={board.id}
              className={`${color.bg} border ${color.border} rounded-lg p-6 relative cursor-pointer hover:shadow-md transition-shadow`}
              onClick={() => onOpenBoard(board.id)}
            >
              {/* Pin/Star/Delete 버튼 */}
              <div className="absolute top-3 right-3 flex space-x-1">
                <PinButton 
                  boardId={board.id}
                  isPinned={board.is_pinned}
                  onToggle={onTogglePin}
                />
                <StarButton 
                  boardId={board.id}
                  isStarred={board.is_starred}
                  onToggle={onToggleStar}
                />
                <DeleteButton
                  boardId={board.id}
                  boardName={board.name}
                  onDelete={onDeleteBoard}
                />
              </div>

              {/* 보드 정보 */}
              <div className="pr-16">
                <div className="flex items-center space-x-2 mb-2">
                  {board.is_pinned && <span className="text-xs">📌</span>}
                  {board.is_starred && <span className="text-xs">⭐</span>}
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${color.text} break-words`}>
                  {board.name}
                </h3>
                {board.description && (
                  <p className={`text-sm mb-3 ${color.text} opacity-80 line-clamp-2`}>
                    {board.description}
                  </p>
                )}
                <p className={`text-xs mb-4 ${color.text} opacity-70`}>
                  생성: {formatDate(board.created_at)}
                </p>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBoard(board.id);
                }}
                className={`w-full px-4 py-2 rounded text-sm text-white transition-colors ${color.button}`}
              >
                보드 열기
              </button>
            </div>
          );
        })}

        {/* 보드가 없을 때 */}
        {boards.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p className="text-lg mb-2">아직 생성된 보드가 없습니다</p>
            <p className="text-sm">새 보드를 만들어서 시작해보세요!</p>
          </div>
        )}
      </div>
    </div>
  );
}
