import { ref } from 'vue';
import { useNuxtApp } from '#app';
import { useAuth } from './useAuth';

export const useStorage = () => {
  const { $supabase } = useNuxtApp();
  const { user } = useAuth();
  const loading = ref(false);
  const error = ref('');

  /**
   * Upload an image to Supabase Storage
   * @param bucket The name of your Supabase storage bucket (e.g., 'avatars')
   * @param file The file object from an HTML input
   * @param customPath Optional: specific path, defaults to user_id/filename
   * @returns { url: string } | null
   */
  const uploadImage = async (bucket: string, file: File, customPath?: string) => {
    loading.value = true;
    error.value = '';

    try {
      // Create a unique filepath using timestamp and user ID
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = customPath || `${user.value?.id || 'public'}/${fileName}`;

      const { data, error: uploadError } = await $supabase.storage
        .from(bucket)
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      // Get the publicly accessible URL
      const { data: { publicUrl } } = $supabase.storage
        .from(bucket)
        .getPublicUrl(data.path);

      return { url: publicUrl, path: data.path };

    } catch (err: any) {
      error.value = err.message || 'Error uploading image';
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete an image from Supabase Storage
   */
  const deleteImage = async (bucket: string, path: string) => {
    loading.value = true;
    try {
      const { error: err } = await $supabase.storage.from(bucket).remove([path]);
      if (err) throw err;
      return true;
    } catch (err: any) {
      error.value = err.message || 'Error deleting image';
      return false;
    } finally {
      loading.value = false;
    }
  };

  return {
    uploadImage,
    deleteImage,
    loading,
    error
  };
};
