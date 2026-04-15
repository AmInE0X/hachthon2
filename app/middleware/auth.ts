import { defineNuxtRouteMiddleware, navigateTo } from '#app';
import { useAuth } from '../composables/useAuth';

export default defineNuxtRouteMiddleware(async (to, from) => {
  if (import.meta.server) return; // Client-side check mostly since client plugin

  const { user, initAuth } = useAuth();
  
  // Wait for initial session fetch if not ready
  await initAuth();

  // If going to a protected route and not logged in
  const isAuthRoute = to.path === '/login' || to.path === '/register';
  
  if (!user.value && !isAuthRoute) {
    return navigateTo('/login');
  }

  // If going to login but already authenticated
  if (user.value && isAuthRoute) {
    return navigateTo('/admin');
  }
});
