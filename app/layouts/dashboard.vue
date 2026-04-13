<template>
  <div class="flex min-h-screen bg-base-100 text-base-content font-sans transition-colors duration-300 overflow-hidden">
    <!-- Dashboard Sidebar -->
    <UiAppSidebar v-model:collapsed="isSidebarCollapsed">
      <li>
        <NuxtLink to="/" class="active">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span v-if="!isSidebarCollapsed">Overview</span>
        </NuxtLink>
      </li>
      <li>
        <a>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
          <span v-if="!isSidebarCollapsed">Analytics</span>
        </a>
      </li>
      <li>
        <a>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          <span v-if="!isSidebarCollapsed">Messages</span>
        </a>
      </li>
      
      <!-- Footer slot for User Profile / Logout -->
      <template #footer>
        <UiAppButton variant="ghost" block class="justify-start opacity-70 px-2" :class="isSidebarCollapsed ? 'p-0 justify-center' : ''" @click="handleLogout">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          <span v-if="!isSidebarCollapsed">Sign Out</span>
        </UiAppButton>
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
