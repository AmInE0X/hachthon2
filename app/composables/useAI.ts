import { ref } from 'vue';

export function useAI() {
  const loading = ref(false);
  const error = ref('');

  const callAIEndpoint = async (endpoint: string, payload: object) => {
    loading.value = true;
    error.value = '';
    try {
      const response = await $fetch<any>(`/api/ai/${endpoint}`, {
        method: 'POST',
        body: payload
      });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'An error occurred connecting to AI';
      return null;
    } finally {
      loading.value = false;
    }
  };

  const generate = (prompt: string) => callAIEndpoint('generate', { prompt });
  const summarize = (text: string) => callAIEndpoint('summarize', { text });
  const fixCode = (code: string) => callAIEndpoint('code-fix', { code });

  return {
    generate,
    summarize,
    fixCode,
    loading,
    error
  };
}
