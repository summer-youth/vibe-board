/**
 * Shared Types
 * FSD 구조에 맞게 도메인별로 타입 분리
 */

// User 도메인 타입
export type { User, UserMetadata, AuthState } from './user';

// Board 도메인 타입
export type { Board, CreateBoardInput, UpdateBoardInput } from './board';

// Element 도메인 타입
export type {
  ElementType,
  Position,
  Size,
  NoteColor,
  BoardElement,
  CreateElementInput,
  UpdateElementInput,
} from './element';
