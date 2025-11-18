import { supabase } from '@/shared/lib/supabase/client';
import { BoardElement, CreateElementInput, UpdateElementInput } from '@/shared/types';

/**
 * 보드의 모든 요소 가져오기
 */
export async function fetchElements(boardId: number) {
  try {
    const { data, error } = await supabase
      .from('board_elements')
      .select('*')
      .eq('board_id', boardId)
      .order('z_index', { ascending: true })
      .order('created_at', { ascending: true });

    if (error) throw error;
    return { elements: data as BoardElement[], error: null };
  } catch (error) {
    console.error('요소 목록 가져오기 실패:', error);
    return { elements: null, error };
  }
}

/**
 * 요소 생성
 */
export async function createElement(userId: string, input: CreateElementInput) {
  try {
    const { data, error } = await supabase
      .from('board_elements')
      .insert({
        board_id: input.board_id,
        user_id: userId,
        type: input.type,
        content: input.content,
        position: input.position,
        size: input.size || { width: 200, height: 200 },
        color: input.color || 'yellow',
        z_index: 0,
      })
      .select()
      .single();

    if (error) throw error;
    return { element: data as BoardElement, error: null };
  } catch (error) {
    console.error('요소 생성 실패:', error);
    return { element: null, error };
  }
}

/**
 * 요소 업데이트
 */
export async function updateElement(elementId: number, input: UpdateElementInput) {
  try {
    const { data, error } = await supabase
      .from('board_elements')
      .update(input)
      .eq('id', elementId)
      .select()
      .single();

    if (error) throw error;
    return { element: data as BoardElement, error: null };
  } catch (error) {
    console.error('요소 업데이트 실패:', error);
    return { element: null, error };
  }
}

/**
 * 요소 삭제 (실제 DELETE)
 */
export async function deleteElement(elementId: number) {
  try {
    const { error } = await supabase
      .from('board_elements')
      .delete()
      .eq('id', elementId);

    if (error) throw error;
    return { success: true, error: null };
  } catch (error) {
    console.error('요소 삭제 실패:', error);
    return { success: false, error };
  }
}

/**
 * 요소 위치 업데이트 (드래그용)
 */
export async function updateElementPosition(elementId: number, position: { x: number; y: number }) {
  return updateElement(elementId, { position });
}

/**
 * 요소 Z-index 업데이트 (앞으로 가져오기용)
 */
export async function bringElementToFront(elementId: number, maxZIndex: number) {
  return updateElement(elementId, { z_index: maxZIndex + 1 });
}

