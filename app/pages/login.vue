<template>
  <div class="w-full">
    <div class="mb-10 text-left">
      <h1 class="text-4xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight mb-2">Welcome back.</h1>
      <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium italic">Enter your credentials to access the grid.</p>
    </div>

    <form @submit.prevent="handleLogin" class="space-y-6">
      <UiBaseInput 
        v-model="email" 
        type="email" 
        label="Professional Email" 
        placeholder="name@university.edu" 
        required 
        :disabled="loading"
        class="font-bold"
      />
      
      <div class="space-y-1">
          <UiBaseInput 
            v-model="password" 
            type="password" 
            label="Secret Key" 
            placeholder="••••••••" 
            required
            :disabled="loading"
            class="font-bold"
          />
          <div class="text-right">
              <a href="#" class="text-[0.65rem] font-black text-indigo-600 uppercase tracking-widest hover:underline">Forgot Access?</a>
          </div>
      </div>

      <div class="flex items-center gap-3">
        <input type="checkbox" v-model="rememberMe" class="checkbox checkbox-primary checkbox-sm rounded-lg border-2" />
        <span class="text-xs font-bold text-slate-500 dark:text-slate-400 dark:text-slate-400">Stay synchronized</span>
      </div>
      
      <button 
        type="submit" 
        :disabled="loading"
        class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
      >
        <span v-if="loading" class="loading loading-spinner loading-xs text-white"></span>
        Initialize Session
      </button>
    </form>

    <div class="relative my-10">
      <div class="absolute inset-x-0 top-1/2 h-px bg-slate-100 dark:bg-slate-800"></div>
      <div class="relative flex justify-center text-[0.6rem] font-black uppercase tracking-[0.3em] text-slate-300">
        <span class="bg-white dark:bg-slate-900 px-4">External Verification</span>
      </div>
    </div>

    <button 
        @click="handleGoogleLogin" 
        :disabled="loading"
        class="w-full py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 text-slate-700 dark:text-slate-200 dark:text-slate-200 font-black rounded-2xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[0.65rem]"
    >
      <svg viewBox="0 0 48 48" class="w-5 h-5">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
        <path fill="#4285F4" d="M46.64 24.55c0-1.65-.15-3.23-.42-4.75H24v9.06h12.7c-.55 2.87-2.16 5.3-4.59 6.93l7.98 6.19c4.66-4.29 7.55-10.61 7.55-17.43z"/>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.98-6.19c-2.21 1.48-5.04 2.35-7.91 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
      </svg>
      Continue with Google
    </button>

    <p class="mt-10 text-center text-xs font-bold text-slate-400">
      Need a grid? 
      <NuxtLink to="/register" class="text-indigo-600 font-black hover:underline ml-1">Generate Identity</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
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
