<template>
  <UiAppCard class="mx-auto w-full" bordered>
    <div class="text-center pb-4">
      <h2 class="text-3xl font-extrabold text-base-content tracking-tight">Welcome back</h2>
      <p class="mt-2 text-base-content/60">Sign in to your account</p>
    </div>

    <form @submit.prevent="handleLogin" class="space-y-4">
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
        :error="submitted && !password ? 'Password is required' : ''"
      />

      <div class="flex items-center justify-between pb-2">
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" v-model="rememberMe" class="checkbox checkbox-primary checkbox-sm" />
          <span class="text-sm">Remember me</span>
        </label>
        <a href="#" class="text-sm text-primary hover:text-primary/80">Forgot password?</a>
      </div>
      
      <UiAppButton type="submit" variant="primary" block :loading="loading">
        Sign in
      </UiAppButton>
    </form>

    <template #actions>
      <div class="w-full text-center text-sm pt-4 border-t border-base-200 mt-2">
        Don't have an account? 
        <NuxtLink to="/register" class="text-primary font-semibold hover:underline">Sign up</NuxtLink>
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

const { login, loading } = useAuth();
const { error: toastError, success: toastSuccess } = useToast();

const email = ref('');
const password = ref('');
const rememberMe = ref(false);
const submitted = ref(false);

const handleLogin = async () => {
  submitted.value = true;
  if (!email.value || !password.value) return;

  const result = await login(email.value, password.value, rememberMe.value);
  
  if (result.success) {
    toastSuccess('Signed in successfully!');
    navigateTo('/');
  } else {
    toastError(result.error || 'Failed to sign in');
  }
};
</script>
