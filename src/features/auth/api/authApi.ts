import { supabase } from '@/shared/lib/supabase/client';

/**
 * Google OAuth 로그인
 * Supabase Auth를 사용하여 Google 로그인 페이지로 리다이렉트
 */
export async function signInWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Google 로그인 실패:', error);
    return { data: null, error };
  }
}

/**
 * 로그아웃
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('로그아웃 실패:', error);
    return { error };
  }
}

/**
 * 현재 세션 가져오기
 */
export async function getSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return { session: data.session, error: null };
  } catch (error) {
    console.error('세션 가져오기 실패:', error);
    return { session: null, error };
  }
}

/**
 * 현재 유저 정보 가져오기
 */
export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { user, error: null };
  } catch (error) {
    console.error('유저 정보 가져오기 실패:', error);
    return { user: null, error };
  }
}

