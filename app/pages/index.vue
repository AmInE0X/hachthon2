<template>
  <div>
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
      >
        <p class="pt-2">Cards are highly flexible containers. Built with slots for images, titles, body, and actions. Excellent for portfolios, dashboards, or feeds.</p>
        <template #actions>
          <UiAppButton variant="primary">Read More</UiAppButton>
        </template>
      </UiAppCard>

      <!-- Image Upload Tool -->
      <UiAppCard title="Storage Uploader" bordered>
        <p class="text-sm opacity-80 mb-4">Direct integration with Supabase Storage via `useStorage.ts`</p>
        <UiAppImageUpload bucket="public-images" aspectRatio="square" />
      </UiAppCard>
    </div>

    <!-- Modal Component -->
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
import { ref, reactive } from 'vue';
import { useToast } from '../composables/useToast';
import { definePageMeta, useHead } from '#imports';

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
});

const toast = useToast();
const isModalOpen = ref(false);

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

useHead({
  title: 'Dashboard | Hackathon Kit'
});
</script>
