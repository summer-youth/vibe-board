/**
 * Element 도메인 타입 정의
 */

/**
 * 요소 타입
 */
export type ElementType = 'note' | 'image';

/**
 * 위치 좌표
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * 크기
 */
export interface Size {
  width: number;
  height: number;
}

/**
 * 스티키노트 색상
 */
export type NoteColor = 'yellow' | 'pink' | 'green' | 'blue' | 'purple' | 'orange';

/**
 * 보드 요소 엔티티
 */
export interface BoardElement {
  id: number; // 1부터 자동 증가
  board_id: number; // boards.id 참조
  user_id: string; // UUID (users.id 참조)
  type: ElementType;
  content: string;
  position: Position;
  size: Size;
  color?: NoteColor;
  z_index: number;
  created_at: string;
  updated_at: string;
}

/**
 * 요소 생성 입력 타입
 */
export interface CreateElementInput {
  board_id: number; // boards.id 참조
  type: ElementType;
  content: string;
  position: Position;
  size?: Size;
  color?: NoteColor;
}

/**
 * 요소 업데이트 입력 타입
 */
export interface UpdateElementInput {
  content?: string;
  position?: Position;
  size?: Size;
  color?: NoteColor;
  z_index?: number;
}

