import { supabase } from '@/shared/lib/supabase/client';

const BUCKET_NAME = 'board-image';

/**
 * 이미지 파일 업로드
 */
export async function uploadImage(file: File, userId: string): Promise<{ url: string | null; error: Error | null }> {
  try {
    // 파일명 생성 (충돌 방지를 위해 타임스탬프 + 랜덤 추가)
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    console.log('📤 이미지 업로드 시작:', fileName);

    // Supabase Storage에 업로드
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('❌ 업로드 실패:', error);
      throw error;
    }

    // Public URL 가져오기
    const { data: { publicUrl } } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);

    console.log('✅ 업로드 완료:', publicUrl);
    return { url: publicUrl, error: null };
  } catch (error) {
    console.error('이미지 업로드 실패:', error);
    return { url: null, error: error as Error };
  }
}

/**
 * 이미지 파일 삭제
 */
export async function deleteImage(imageUrl: string): Promise<{ success: boolean; error: Error | null }> {
  try {
    // URL에서 파일 경로 추출
    const urlParts = imageUrl.split(`${BUCKET_NAME}/`);
    if (urlParts.length < 2) {
      throw new Error('Invalid image URL');
    }
    const filePath = urlParts[1];

    console.log('🗑️ 이미지 삭제 시작:', filePath);

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.error('❌ 삭제 실패:', error);
      throw error;
    }

    console.log('✅ 이미지 삭제 완료');
    return { success: true, error: null };
  } catch (error) {
    console.error('이미지 삭제 실패:', error);
    return { success: false, error: error as Error };
  }
}

/**
 * 이미지 크기 검증
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // 파일 타입 검증
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: '지원하지 않는 이미지 형식입니다. (JPG, PNG, GIF, WEBP만 가능)' };
  }

  // 파일 크기 검증 (5MB 제한)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return { valid: false, error: '이미지 크기는 5MB 이하여야 합니다.' };
  }

  return { valid: true };
}

