import { ref } from 'vue';
import { useNuxtApp } from '#app';
import type { User } from '@supabase/supabase-js';

const user = ref<User | null>(null);
const authInitialized = ref(false);

export const useAuth = () => {
  const $supabase = useSupabaseClient();
  const loading = ref(false);
  const error = ref('');

  // Initialize auth state (check if user exists on mount)
  const initAuth = async () => {
    if (authInitialized.value || import.meta.server) return;
    
    authInitialized.value = true;
    
    // Get current session
    const { data: { session } } = await $supabase.auth.getSession();
    user.value = session?.user || null;

    // Listen to changes (login, logout, token refresh)
    $supabase.auth.onAuthStateChange((event, session) => {
      user.value = session?.user || null;
    });
  };

  const login = async (email: string, password: string, rememberMe: boolean = false) => {
    loading.value = true;
    error.value = '';
    
    try {
      const { data, error: err } = await $supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (err) throw err;
      user.value = data.user;
      return { success: true };
    } catch (err: any) {
      error.value = err.message || 'Login failed';
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  };

  const register = async (email: string, password: string) => {
    loading.value = true;
    error.value = '';
    
    try {
      const { data, error: err } = await $supabase.auth.signUp({
        email,
        password,
      });
      
      if (err) throw err;
      
      // Some configs require email confirmation. If user is instantly generated:
      if (data.session) {
        user.value = data.user;
      } else {
        error.value = 'Registration successful! Please confirm your email.';
      }
      return { success: true, data };
    } catch (err: any) {
      error.value = err.message || 'Registration failed';
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  };

  const loginWithGoogle = async () => {
    loading.value = true;
    error.value = '';
    try {
      const { error: err } = await $supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        }
      });
      if (err) throw err;
    } catch (err: any) {
      error.value = err.message || 'Google login failed';
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    loading.value = true;
    try {
      await $supabase.auth.signOut();
      user.value = null;
    } catch (err: any) {
      console.error('Logout error:', err.message);
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    loading,
    error,
    initAuth,
    login,
    loginWithGoogle,
    register,
    logout
  };
};
