<template>
  <div class="flex min-h-screen bg-base-100 text-base-content font-sans transition-colors duration-300 overflow-hidden">
    <!-- Dashboard Sidebar -->
    <UiAppSidebar v-model:collapsed="isSidebarCollapsed">
      <!-- Main Nav Items -->
      <li>
        <NuxtLink to="/admin" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          <span v-if="!isSidebarCollapsed">Dashboard</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/admin/courses" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
          <span v-if="!isSidebarCollapsed">Data</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/admin/assignments" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          <span v-if="!isSidebarCollapsed">Assignments</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/timetable" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          <span v-if="!isSidebarCollapsed">Timetable</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/conflicts" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <span v-if="!isSidebarCollapsed">Conflicts</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/exports" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
          <span v-if="!isSidebarCollapsed">Export</span>
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/ai-assistant" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#1f2937] hover:text-white transition-colors [&.router-link-active]:bg-[#312e81]/50 [&.router-link-active]:text-white [&.router-link-active]:border-l-4 [&.router-link-active]:border-indigo-500 rounded-none w-full border-l-4 border-transparent">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h15"></path><path d="M12 4.5v15"></path><path d="M8.25 18s1.5-1.5 3.75-1.5 3.75 1.5 3.75 1.5"></path><path d="M12 6c-3 0-5.5 2.5-5.5 5.5S9 17 12 17s5.5-2.5 5.5-5.5S15 6 12 6z"></path></svg>
          <span v-if="!isSidebarCollapsed">AI Assistant</span>
        </NuxtLink>
      </li>
      
      <!-- Footer slot for User Profile / Logout -->
      <template #footer>
        <div class="flex flex-col gap-1 w-full relative">
          <NuxtLink to="/settings" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-[#1f2937] hover:text-white transition-colors w-full border-l-4 border-transparent">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            <span v-if="!isSidebarCollapsed">Settings</span>
          </NuxtLink>
          <NuxtLink to="/help" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-[#1f2937] hover:text-white transition-colors w-full border-l-4 border-transparent">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            <span v-if="!isSidebarCollapsed">Help</span>
          </NuxtLink>
          <!-- Log Out Button -->
          <button class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-50 dark:bg-slate-8000/10 hover:text-red-300 transition-colors w-full border-l-4 border-transparent mt-2 border-t border-[#1f2937] rounded-t-none" @click="handleLogout">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            <span v-if="!isSidebarCollapsed">Sign Out</span>
          </button>
        </div>
      </template>
    </UiAppSidebar>

    <!-- Main Dashboard Body -->
    <div class="flex-1 flex flex-col h-screen overflow-hidden relative">
      <UiAppToast />
      
      <UiAppNavbar :title="user ? `Welcome, ${user.email}` : 'Dashboard'">
        <template #end>
          <UiAppButton variant="ghost" class="btn-circle" @click="toggleTheme">
            <svg v-if="theme === 'light'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
            </svg>
          </UiAppButton>
        </template>
      </UiAppNavbar>
      
      <div class="flex-1 overflow-y-auto pb-20">
        <!-- Render current page here -->
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuth } from '../composables/useAuth';
import { navigateTo } from '#app';

const { user, logout } = useAuth();
const isSidebarCollapsed = ref(false);
const theme = ref('dark');

const handleLogout = async () => {
  await logout();
  navigateTo('/login');
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  if (import.meta.client) {
    document.documentElement.setAttribute('data-theme', theme.value);
  }
};

onMounted(() => {
  if (import.meta.client) {
    document.documentElement.setAttribute('data-theme', theme.value);
  }
});
</script>
