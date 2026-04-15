<template>
<div class="flex flex-col h-screen bg-[#F4F7FE] text-slate-800 dark:text-white dark:text-white font-sans relative overflow-hidden">
    <!-- Top Internal Header (Mockup Style) -->
    <div class="bg-white dark:bg-slate-900 px-8 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 dark:border-slate-700 shrink-0">
      <div class="flex items-center gap-6">
        <div class="relative w-64">
           <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
           <input type="text" placeholder="Search AI threads.." class="w-full bg-slate-100 dark:bg-slate-800/50 rounded-xl py-2 pl-9 pr-4 text-xs font-bold text-slate-600 dark:text-slate-300 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
        </div>
        <div class="flex items-center gap-2 text-xs font-black tracking-widest text-slate-400 uppercase">
          <span class="hover:text-indigo-600 cursor-pointer">ChronoGrid</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m9 18 6-6-6-6"/></svg>
          <span class="text-indigo-600">AI Assistant</span>
        </div>
      </div>
    </div>

    <!-- Connectivity Bar -->
    <div class="bg-[#F4F7FE] py-3 flex justify-center shrink-0">
        <div class="bg-white dark:bg-slate-900 px-4 py-1.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-emerald-50 dark:bg-slate-8000 animate-pulse"></div>
            <span class="text-[0.6rem] font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase tracking-widest">Connected to: ChronoGrid Schedule Data</span>
        </div>
    </div>

    <!-- Chat Area -->
    <main class="flex-1 overflow-y-auto px-8 lg:px-24 py-8 space-y-8 no-scrollbar scroll-smooth" id="chatbox">
      
      <!-- Greeting / Bot Message -->
      <div class="flex gap-4 max-w-4xl">
        <div class="w-10 h-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center text-white shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/></svg>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm space-y-4">
          <h2 class="text-2xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">Hello, Professor.</h2>
          <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium leading-relaxed">I’ve analyzed the current university schedule for Semester 2. I can help you detect scheduling conflicts, optimize room allocations, or export specific faculty views. What can I help you with today?</p>
        </div>
      </div>

      <!-- User Message -->
      <div v-for="(msg, idx) in messages" :key="idx" :class="msg.role === 'user' ? 'flex justify-end pr-2' : 'flex gap-4 max-w-4xl'">
        <template v-if="msg.role === 'user'">
           <div class="flex gap-4 max-w-2xl">
              <div class="bg-indigo-600 text-white rounded-3xl p-6 px-8 shadow-xl shadow-indigo-100">
                <p class="text-sm font-bold leading-relaxed">{{ msg.content }}</p>
              </div>
              <div class="w-10 h-10 shrink-0 bg-indigo-50 dark:bg-slate-8000 rounded-xl flex items-center justify-center text-white shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
           </div>
        </template>
        <template v-else>
           <div class="w-10 h-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center text-white shadow-lg">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/></svg>
           </div>
           <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm space-y-6 w-full max-w-3xl">
              <div class="space-y-4">
                <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium leading-relaxed" v-html="msg.content"></p>
                
                <!-- Conflict Table Render -->
                <div v-if="msg.type === 'conflicts'" class="border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-2xl overflow-hidden mt-4">
                   <table class="w-full text-left border-collapse">
                      <thead class="bg-slate-800 text-white text-[0.65rem] font-black uppercase tracking-[0.2em]">
                         <tr>
                            <th class="py-4 px-6">Time</th>
                            <th class="py-4 px-6">Course</th>
                            <th class="py-4 px-6">Type</th>
                            <th class="py-4 px-6 text-center">Action</th>
                         </tr>
                      </thead>
                      <tbody class="text-xs font-bold text-slate-800 dark:text-white dark:text-white">
                         <tr v-for="(row, ridx) in msg.data" :key="ridx" class="border-t border-slate-50" :class="(ridx as number) % 2 === 1 ? 'bg-red-50/30' : ''">
                            <td class="py-4 px-6 tracking-tight">{{ row.time }}</td>
                            <td class="py-4 px-6 font-black text-indigo-600">{{ row.course }}</td>
                            <td class="py-4 px-6">
                               <span class="px-2 py-0.5 rounded uppercase text-[0.6rem] font-black" :class="row.type === 'TD' ? 'bg-emerald-50 dark:bg-slate-800 text-emerald-600' : 'bg-indigo-50 dark:bg-slate-8000 text-white'">{{ row.type }}</span>
                            </td>
                            <td class="py-4 px-6 text-center">
                               <button @click="handleRowAction(row.action)" class="text-[0.65rem] font-black uppercase text-indigo-600 tracking-widest hover:underline">{{ row.action }}</button>
                            </td>
                         </tr>
                      </tbody>
                   </table>
                </div>

                <div v-if="msg.type === 'conflicts'" class="flex gap-2">
                   <button class="bg-indigo-600 hover:bg-indigo-700 text-white text-[0.65rem] font-black px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-100 flex items-center gap-2 transition-all uppercase tracking-widest">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 2v20M2 12h20"/></svg>
                      Auto-Resolve Both
                   </button>
                   <button class="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 dark:border-slate-700 text-slate-500 dark:text-slate-400 dark:text-slate-400 text-[0.65rem] font-black px-6 py-2.5 rounded-xl transition-all uppercase tracking-widest">
                      Ignore Conflicts
                   </button>
                </div>
              </div>
           </div>
        </template>
      </div>

      <!-- Thinking State -->
      <div v-if="loading" class="flex gap-4">
        <div class="w-10 h-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center text-white shadow-lg animate-pulse">
           <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m12.72-12.72l-1.41 1.41"/></svg>
        </div>
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 px-8 border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm italic text-slate-400 font-bold text-sm">
           Thinking...
        </div>
      </div>
    </main>

    <!-- Bottom Controls -->
    <footer class="shrink-0 pb-8 px-8 lg:px-24 space-y-4">
       <!-- Quick Chips -->
       <div class="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button v-for="chip in chips" :key="chip.text" @click="input = chip.text" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 px-5 py-2 rounded-xl text-[0.7rem] font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 transition-all flex items-center gap-2 shadow-sm whitespace-nowrap uppercase tracking-widest">
             <div v-html="chip.icon" class="w-3.5 h-3.5 text-slate-400"></div>
             {{ chip.text }}
          </button>
       </div>

       <!-- Input Bar -->
       <div class="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-2xl shadow-indigo-100/30 rounded-3xl p-2 flex items-center">
          <button class="p-3 text-slate-400 hover:text-indigo-600 transition-colors pl-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2.13 2.13 0 1 1-3-3l8.5-8.48"/></svg>
          </button>
          <input 
            v-model="input"
            @keyup.enter="sendMessage"
            type="text" 
            placeholder="Ask ChronoGrid AI to optimize your timetable..." 
            class="flex-1 bg-transparent border-none py-5 px-4 font-bold text-slate-600 dark:text-slate-300 dark:text-slate-300 placeholder:text-slate-300 outline-none" 
          />
          <button @click="sendMessage" :disabled="!input.trim() || loading" class="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 transition-all active:scale-95 ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"/></svg>
          </button>
       </div>

       <div class="text-center">
          <span class="text-[0.55rem] font-black text-slate-300 uppercase tracking-[0.3em]">Powered by ChronoGrid Neural Engine v2.4</span>
       </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, computed } from 'vue'
import { definePageMeta, navigateTo, useRoute } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const route = useRoute()
const scheduleId = computed(() => route.query.id as string || '')

const input = ref('')
const loading = ref(false)
const messages = ref<any[]>([])

const chips = [
  { text: 'Show Thursday conflicts', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>` },
  { text: 'Suggest a room for MATHS-L1 TD', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
  { text: 'Export PDF for Faculty of Arts', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>` }
]

onMounted(() => {
  // Mock Initial State from Image
  setTimeout(() => {
    messages.value.push({ 
      role: 'user', 
      content: 'Are there any overlapping sessions for Building C on Thursday morning?' 
    })
    
    setTimeout(() => {
      messages.value.push({ 
        role: 'model', 
        type: 'conflicts',
        content: `I found <span class="text-red-600 font-black">2 critical conflicts</span> in Building C for Thursday, Oct 12th. Both involve Room C-104 between 09:00 and 11:00.`,
        data: [
          { time: '09:00 - 10:30', course: 'MATHS-L1', type: 'TD', action: 'REASSIGN' },
          { time: '09:30 - 11:00', course: 'PHYS-L2', type: 'COURS', action: 'RESOLVE' }
        ]
      })
      scrollToBottom()
    }, 1000)
  }, 500)
})

async function sendMessage() {
  if (!input.value.trim() || loading.value) return
  
  const userText = input.value
  messages.value.push({ role: 'user', content: userText })
  input.value = ''
  loading.value = true
  scrollToBottom()

  try {
    const res: any = await $fetch('/api/ai/chat', {
      method: 'POST',
      body: {
        scheduleId: scheduleId.value,
        messages: messages.value.map(m => ({ role: m.role, content: m.content }))
      }
    })

    // Smart Parser: Check for JSON block in the AI response
    let finalContent = res.reply
    let extractedData = null
    let type = 'text'

    if (res.reply.includes('{') && res.reply.includes('}')) {
      try {
        // Extract JSON from markdown or raw string
        const jsonMatch = res.reply.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0])
          if (parsed.type === 'conflicts') {
            type = 'conflicts'
            finalContent = parsed.content
            extractedData = parsed.data
          }
        }
      } catch (e) {
        console.warn('AI returned invalid JSON block:', e)
      }
    }

    messages.value.push({ 
      role: 'model', 
      type,
      content: finalContent,
      data: extractedData
    })
  } catch (err: any) {
    messages.value.push({ 
      role: 'model', 
      content: `Neural Engine Error: ${err.message || 'System timeout'}` 
    })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

function handleRowAction(action: string) {
  alert(`Triggering ${action} logic via Neural Engine...`)
}

function scrollToBottom() {
  nextTick(() => {
    const box = document.getElementById('chatbox')
    if (box) box.scrollTop = box.scrollHeight
  })
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
