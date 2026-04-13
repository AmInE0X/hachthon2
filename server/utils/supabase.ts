import { createClient } from '@supabase/supabase-js';

// Server-side Supabase client boilerplate.
// For admin tasks (bypassing RLS), use your SERVICE_ROLE key.
export const getServerSupabase = () => {
  const config = useRuntimeConfig();
  
  return createClient(
    config.public.supabaseUrl,
    process.env.SUPABASE_SERVICE_KEY || config.public.supabaseKey
  );
};
