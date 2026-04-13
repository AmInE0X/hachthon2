<template>
  <div class="flex min-h-screen bg-base-100 text-base-content font-sans transition-colors duration-300 overflow-hidden">
    
    <!-- Dashboard Sidebar -->
    <UiAppSidebar v-model:collapsed="isSidebarCollapsed">
      <li>
        <a class="active">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span v-if="!isSidebarCollapsed">Overview</span>
        </a>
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
      
      <!-- Footer slot for settings -->
      <template #footer>
        <button class="btn btn-ghost w-full justify-start opacity-70 px-2" :class="isSidebarCollapsed ? 'p-0 justify-center' : ''">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          <span v-if="!isSidebarCollapsed">Settings</span>
        </button>
      </template>
    </UiAppSidebar>

    <!-- Main Dashboard Body -->
    <div class="flex-1 flex flex-col h-screen overflow-hidden relative">
      <UiAppToast />
      
      <UiAppNavbar title="Dashboard Layout">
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
        <main class="container mx-auto p-4 md:p-8 space-y-12 max-w-5xl">
      <!-- Header -->
      <section class="text-center py-10 space-y-4">
        <h1 class="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent pb-2">
          Supercharge your Build
        </h1>
        <p class="text-lg opacity-80 max-w-2xl mx-auto">
          Everything you need to build a premium MVP in under 6 hours. Nuxt 3, Tailwind v4, and daisyUI out of the box.
        </p>
        <div class="pt-4 flex justify-center gap-4">
          <UiAppButton variant="primary" @click="toast.success('Started building immediately!')">
            Get Started
          </UiAppButton>
          <UiAppButton outline @click="isModalOpen = true">
            View Components
          </UiAppButton>
        </div>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Buttons & Interactivity -->
        <UiAppCard title="Buttons & Badges" bordered>
          <div class="space-y-6 pt-2">
            <div class="flex flex-wrap gap-2">
              <UiAppButton variant="primary">Primary</UiAppButton>
              <UiAppButton variant="secondary">Secondary</UiAppButton>
              <UiAppButton variant="accent">Accent</UiAppButton>
              <UiAppButton variant="ghost">Ghost</UiAppButton>
            </div>
            
            <div class="flex flex-wrap gap-2 items-center">
              <UiAppButton outline variant="info" size="sm">Outline Sm</UiAppButton>
              <UiAppButton loading variant="error">Loading Wait</UiAppButton>
            </div>
            
            <div class="flex flex-wrap gap-2 items-center">
              <UiAppBadge variant="primary">New Feature</UiAppBadge>
              <UiAppBadge variant="secondary" outline>v1.0.0</UiAppBadge>
              <UiAppBadge variant="accent" ghost>Pro</UiAppBadge>
            </div>
            
            <div class="flex items-center gap-4">
              <span class="text-sm font-medium">Loaders: </span>
              <UiAppLoader variant="primary" />
              <UiAppLoader type="bars" variant="accent" />
              <UiAppLoader type="dots" variant="secondary" size="lg" />
            </div>
          </div>
        </UiAppCard>

        <!-- Forms & Inputs -->
        <UiAppCard title="Forms & Inputs" bordered>
          <form @submit.prevent="handleSubmit" class="space-y-4 pt-2">
            <UiBaseInput 
              v-model="formData.name"
              label="Full Name" 
              placeholder="John Doe" 
              required
            />
            
            <UiBaseInput 
              v-model="formData.email"
              type="email"
              label="Email Address" 
              placeholder="hello@example.com"
              :error="emailError"
              @blur="validateEmail"
            />

            <UiBaseInput 
              v-model="formData.search"
              placeholder="Search components..."
              size="sm"
            >
              <template #leading>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </template>
            </UiBaseInput>
            
            <UiAppButton type="submit" variant="neutral" block>Submit Form</UiAppButton>
          </form>
        </UiAppCard>
        
        <!-- Cards Showcase -->
        <UiAppCard 
          title="Premium Cards" 
          image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
          compact
          bordered
          class="md:col-span-2"
        >
          <p class="pt-2">Cards are highly flexible containers. Built with slots for images, titles, body, and actions. Excellent for portfolios, dashboards, or feeds.</p>
          <template #actions>
            <UiAppButton variant="primary">Read More</UiAppButton>
          </template>
        </UiAppCard>
      </div>
        </main>
      </div>
    </div>
    <UiAppModal v-model="isModalOpen" title="Components Explorer" :bottom="false">
      <p class="py-4">
        You've correctly opened the modal context. You can use it for confirmations, settings, or extended interactions without losing context.
      </p>
      <template #actions>
        <UiAppButton outline variant="error" @click="isModalOpen = false">Cancel</UiAppButton>
        <UiAppButton variant="primary" @click="isModalOpen = false; toast.success('Action Confirmed!')">Confirm</UiAppButton>
      </template>
    </UiAppModal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useToast } from './composables/useToast';
import { useHead } from '#imports';

// Initialize the toast manager
const toast = useToast();

const isModalOpen = ref(false);
const isSidebarCollapsed = ref(false);

const formData = reactive({
  name: '',
  email: '',
  search: ''
});

const emailError = ref('');

const validateEmail = () => {
  if (formData.email && !formData.email.includes('@')) {
    emailError.value = 'Invalid email format';
  } else {
    emailError.value = '';
  }
};

const handleSubmit = () => {
  validateEmail();
  if (!emailError.value && formData.name) {
    toast.success(`Welcome aboard, ${formData.name}!`);
  } else {
    toast.error('Please fix the errors before submitting.');
  }
};

const theme = ref('dark');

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

useHead({
  title: 'Nuxt 3 Hackathon Template',
  htmlAttrs: {
    'data-theme': theme.value
  },
  meta: [
    { name: 'description', content: 'Rapid development design system MVP' }
  ]
});
</script>
