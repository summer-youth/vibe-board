import { Board } from '@/shared/types';

/**
 * 보드 정렬 함수
 * 1순위: Pinned (고정된 보드)
 * 2순위: 최신순 (created_at)
 */
export function sortBoards(boards: Board[]): Board[] {
  return [...boards].sort((a, b) => {
    // 1. Pinned 우선
    if (a.is_pinned && !b.is_pinned) return -1;
    if (!a.is_pinned && b.is_pinned) return 1;
    
    // 2. 최신순 정렬 (created_at)
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return dateB - dateA;
  });
}

