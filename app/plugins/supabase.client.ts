import { defineNuxtPlugin } from '#app';
import { createClient } from '@supabase/supabase-js';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  // Create a single supabase client for interacting with your database
  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseKey
  );

  return {
    provide: {
      // supabase is already provided by @nuxtjs/supabase module!
      // supabase 
    }
  };
});
