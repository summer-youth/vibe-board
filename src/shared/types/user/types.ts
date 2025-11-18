/**
 * User 도메인 타입 정의
 */

/**
 * 사용자 메타데이터
 */
export interface UserMetadata {
  avatar_url?: string;
  full_name?: string;
  name?: string;
}

/**
 * 사용자 엔티티
 */
export interface User {
  id: string;
  email: string;
  user_metadata?: UserMetadata;
}

/**
 * 인증 상태
 */
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

