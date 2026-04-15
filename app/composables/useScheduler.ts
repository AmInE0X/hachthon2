import { ref } from 'vue'

export function useScheduler() {
  const loading = ref(false)
  const progress = ref<string[]>([])
  const result = ref<{ sessionCount: number; conflictCount: number, conflicts: any[], schedule: any } | null>(null)
  
  async function generate(options: { useLocalSearch: boolean; useAI: boolean; name: string }) {
    loading.value = true
    progress.value = []
    
    progress.value.push('⟳ Fetching entities from database...')
    try {
      const data = await $fetch<any>('/api/schedule/generate', { method: 'POST', body: options })
      progress.value.push(`✓ ${data.sessionCount} sessions placed`)
      progress.value.push(data.conflictCount > 0 ? `⚠ ${data.conflictCount} conflicts detected` : '✓ No conflicts — perfect schedule!')
      result.value = data
    } catch (e: any) {
      const msg = e.data?.message || e.message || 'Unknown Engine Error'
      progress.value.push('✗ Generation failed: ' + msg)
    } finally {
      loading.value = false
    }
  }
  
  return { loading, progress, result, generate }
}
