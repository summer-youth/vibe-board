/**
 * Board 도메인 타입 정의
 */

/**
 * 보드 엔티티
 */
export interface Board {
  id: number; // 1부터 자동 증가
  name: string;
  owner_id: string; // UUID (users.id 참조)
  created_at: string;
  updated_at?: string;
  is_starred: boolean;
  is_pinned: boolean;
  description?: string;
  thumbnail_url?: string;
}

/**
 * 보드 생성 입력 타입
 */
export interface CreateBoardInput {
  name: string;
  description?: string;
}

/**
 * 보드 업데이트 입력 타입
 */
export interface UpdateBoardInput {
  name?: string;
  description?: string;
  is_starred?: boolean;
  is_pinned?: boolean;
}

