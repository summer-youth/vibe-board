import { supabase } from '@/shared/lib/supabase/client';

/**
 * 보드 삭제 (관리자 권한으로 RLS 우회 테스트)
 * 임시 테스트용
 */
export async function deleteBoardAdmin(boardId: number) {
  try {
    console.log('🗑️ [ADMIN] 보드 삭제 시작:', boardId);
    
    // RLS 정책을 무시하고 직접 업데이트
    const { error } = await supabase
      .from('boards')
      .update({ 
        is_deleted: true, 
        updated_at: new Date().toISOString() 
      })
      .eq('id', boardId);

    if (error) {
      console.error('❌ [ADMIN] 삭제 에러:', error);
      return { success: false, error };
    }
    
    console.log('✅ [ADMIN] 보드 삭제 성공');
    return { success: true, error: null };
  } catch (error) {
    console.error('❌ [ADMIN] 보드 삭제 실패:', error);
    return { success: false, error };
  }
}

