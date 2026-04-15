<template>
  <div class="h-full bg-base-200/30 p-4 md:p-8 flex flex-col gap-6 max-w-7xl mx-auto">
    <div class="flex justify-between items-end">
      <div>
        <h1 class="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ChronoGrid AI Assistant</h1>
        <p class="text-base-content/60 mt-1">Chat naturally with the timetable intelligence engine.</p>
      </div>
      <!-- If schedule selected context via query (?) -->
    </div>

    <div class="card bg-base-100 shadow-xl flex-1 flex flex-col min-h-[500px] border border-base-200">
      <div class="flex-1 p-6 overflow-y-auto flex flex-col gap-4" id="chatbox">
        <div class="chat chat-start">
          <div class="chat-image avatar">
            <div class="w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              AI
            </div>
          </div>
          <div class="chat-header text-xs text-base-content/50 mb-1">ChronoGrid</div>
          <div class="chat-bubble chat-bubble-primary text-primary-content rounded-2xl">
            Hello! I've analyzed the current university schedule data. 
            I can help you detect scheduling conflicts, optimize room allocations, or find answers to specific constraints. 
            What can I help you with today?
          </div>
        </div>

        <div v-for="(msg, idx) in messages" :key="idx" class="chat whitespace-pre-wrap leading-relaxed" :class="msg.role === 'user' ? 'chat-end' : 'chat-start'">
          <div v-if="msg.role === 'model'" class="chat-image avatar">
            <div class="w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              AI
            </div>
          </div>
          <div class="chat-bubble shadow-sm" :class="msg.role === 'user' ? 'chat-bubble-base-300 bg-base-300 text-base-content' : 'chat-bubble-primary text-primary-content'">
            {{ msg.content }}
          </div>
        </div>
        
        <div v-if="loading" class="chat chat-start">
          <div class="chat-image avatar">
            <div class="w-10 rounded-full bg-base-300 animate-pulse"></div>
          </div>
          <div class="chat-bubble bg-base-200 text-base-content/40 flex items-center gap-2">
            <span class="loading loading-dots loading-sm"></span>
            Thinking...
          </div>
        </div>
      </div>

      <div class="p-4 border-t border-base-200 bg-base-100/50">
        <form @submit.prevent="sendMessage" class="flex gap-2 relative">
          <input 
            v-model="input" 
            type="text" 
            placeholder="Ask ChronoGrid AI..." 
            class="input input-bordered w-full rounded-full pl-6 pr-12 focus:ring-2 focus:ring-primary/50"
            :disabled="loading"
          />
          <button type="submit" class="absolute right-2 top-2 btn btn-circle btn-sm btn-primary" :disabled="!input.trim() || loading">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" /></svg>
          </button>
        </form>
        <div class="mt-3 flex gap-2 overflow-x-auto text-xs pb-1">
          <button class="badge badge-outline cursor-pointer whitespace-nowrap hover:bg-base-200" @click="input = 'Show Thursday conflicts'">Show Thursday conflicts</button>
          <button class="badge badge-outline cursor-pointer whitespace-nowrap hover:bg-base-200" @click="input = 'Which teachers have > 8h this week?'">Which teachers have > 8h this week?</button>
          <button class="badge badge-outline cursor-pointer whitespace-nowrap hover:bg-base-200" @click="input = 'Is room B12 free Tuesday at 10:00?'">Is room B12 free Tuesday at 10:00?</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const input = ref('')
const loading = ref(false)
const messages = ref<{role: 'user' | 'model', content: string}[]>([])

// Default to most recent schedule in a real app, hardcoded id or fetched here
const activeScheduleId = ref('demo-schedule-id') 

async function sendMessage() {
  if (!input.value.trim() || loading.value) return
  
  const userText = input.value
  messages.value.push({ role: 'user', content: userText })
  input.value = ''
  loading.value = true
  
  scrollToBottom()

  try {
    const res = await $fetch('/api/ai/chat', {
      method: 'POST',
      body: {
        scheduleId: activeScheduleId.value,
        messages: messages.value.map(m => ({ role: m.role, content: m.content }))
      }
    })
    
    messages.value.push({ role: 'model', content: res.reply })
  } catch (error: any) {
    messages.value.push({ role: 'model', content: `Sorry, I encountered an error: ${error.message}` })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

function scrollToBottom() {
  nextTick(() => {
    const box = document.getElementById('chatbox')
    if (box) box.scrollTop = box.scrollHeight
  })
}
</script>
