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

    <div class="divider text-sm my-6">OR</div>

    <UiAppButton variant="primary" block :disabled="loading" @click="handleGoogleLogin">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="w-5 h-5 mr-2">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
      </svg>
      Continue with Google
    </UiAppButton>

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

const { login, loginWithGoogle, loading } = useAuth();
const { error: toastError, success: toastSuccess } = useToast();

const email = ref('');
const password = ref('');
const rememberMe = ref(false);
const submitted = ref(false);

const handleGoogleLogin = async () => {
  const result = await loginWithGoogle();
  if (result?.success === false) {
    toastError(result.error || 'Failed to login with Google');
  }
};

const handleLogin = async () => {
  submitted.value = true;
  if (!email.value || !password.value) return;

  const result = await login(email.value, password.value, rememberMe.value);
  
  if (result.success) {
    toastSuccess('Signed in successfully!');
    navigateTo('/admin');
  } else {
    toastError(result.error || 'Failed to sign in');
  }
};
</script>
