import { supabase } from '@/shared/lib/supabase/client';
import { Board, CreateBoardInput, UpdateBoardInput } from '@/shared/types';

/**
 * 사용자의 보드 목록 가져오기
 */
export async function fetchBoards(userId: string) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .select('*')
      .eq('owner_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { boards: data as Board[], error: null };
  } catch (error) {
    console.error('보드 목록 가져오기 실패:', error);
    return { boards: null, error };
  }
}

/**
 * 보드 생성
 */
export async function createBoard(userId: string, input: CreateBoardInput) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .insert({
        name: input.name,
        description: input.description,
        owner_id: userId,
        is_starred: false,
        is_pinned: false,
      })
      .select()
      .single();

    if (error) throw error;
    return { board: data as Board, error: null };
  } catch (error) {
    console.error('보드 생성 실패:', error);
    return { board: null, error };
  }
}

/**
 * 보드 업데이트
 */
export async function updateBoard(boardId: number, input: UpdateBoardInput) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .update({
        ...input,
        updated_at: new Date().toISOString(),
      })
      .eq('id', boardId)
      .select()
      .single();

    if (error) throw error;
    return { board: data as Board, error: null };
  } catch (error) {
    console.error('보드 업데이트 실패:', error);
    return { board: null, error };
  }
}

/**
 * 보드 Star 토글
 */
export async function toggleBoardStar(boardId: number, currentStarred: boolean) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .update({ is_starred: !currentStarred })
      .eq('id', boardId)
      .select()
      .single();

    if (error) throw error;
    return { board: data as Board, error: null };
  } catch (error) {
    console.error('보드 Star 토글 실패:', error);
    return { board: null, error };
  }
}

/**
 * 보드 Pin 토글
 */
export async function toggleBoardPin(boardId: number, currentPinned: boolean) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .update({ is_pinned: !currentPinned })
      .eq('id', boardId)
      .select()
      .single();

    if (error) throw error;
    return { board: data as Board, error: null };
  } catch (error) {
    console.error('보드 Pin 토글 실패:', error);
    return { board: null, error };
  }
}

/**
 * 보드 삭제 (실제 DELETE)
 */
export async function deleteBoard(boardId: number) {
  try {
    console.log('🗑️ 보드 삭제 시작:', boardId);
    
    const { error } = await supabase
      .from('boards')
      .delete()
      .eq('id', boardId);

    if (error) {
      console.error('❌ 보드 삭제 실패:', error);
      throw error;
    }
    
    console.log('✅ 보드 삭제 성공:', boardId);
    return { success: true, error: null };
  } catch (error) {
    console.error('❌ 보드 삭제 실패:', error);
    return { success: false, error };
  }
}

/**
 * 단일 보드 가져오기
 */
export async function fetchBoard(boardId: number) {
  try {
    const { data, error } = await supabase
      .from('boards')
      .select('*')
      .eq('id', boardId)
      .single();

    if (error) throw error;
    return { board: data as Board, error: null };
  } catch (error) {
    console.error('보드 가져오기 실패:', error);
    return { board: null, error };
  }
}

