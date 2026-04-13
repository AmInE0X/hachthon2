<template>
  <UiAppCard class="mx-auto w-full max-w-md" bordered>
    <div class="text-center pb-4">
      <h2 class="text-3xl font-extrabold text-base-content tracking-tight">Create Account</h2>
      <p class="mt-2 text-base-content/60">Start building your MVP</p>
    </div>

    <form @submit.prevent="handleRegister" class="space-y-4">
      <UiBaseInput 
        v-model="email" 
        type="email" 
        label="Email address" 
        placeholder="you@example.com" 
        required 
        :disabled="loading"
        :error="submitted && !email ? 'Email is required' : ''"
      />
      
      <UiBaseInput 
        v-model="password" 
        type="password" 
        label="Password" 
        placeholder="••••••••" 
        required
        :disabled="loading"
        :error="submitted && password.length < 6 ? 'Pass must be 6+ chars' : ''"
      />

      <UiAppButton type="submit" variant="primary" block :loading="loading">
        Sign up
      </UiAppButton>
    </form>

    <template #actions>
      <div class="w-full text-center text-sm pt-4 border-t border-base-200 mt-2">
        Already have an account? 
        <NuxtLink to="/login" class="text-primary font-semibold hover:underline">Sign in</NuxtLink>
      </div>
    </template>
  </UiAppCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuth } from '../composables/useAuth';
import { useToast } from '../composables/useToast';
import { navigateTo, definePageMeta } from '#imports';

definePageMeta({
  layout: 'auth',
  middleware: ['auth']
});

const { register, loading } = useAuth();
const { error: toastError, success: toastSuccess } = useToast();

const email = ref('');
const password = ref('');
const submitted = ref(false);

const handleRegister = async () => {
  submitted.value = true;
  if (!email.value || password.value.length < 6) return;

  const result = await register(email.value, password.value);
  
  if (result.success) {
    toastSuccess('Registered successfully!');
    navigateTo('/');
  } else {
    toastError(result.error || 'Failed to register');
  }
};
</script>
