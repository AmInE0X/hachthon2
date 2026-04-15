import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],
  modules: ['@nuxtjs/supabase', '@pinia/nuxt', '@vueuse/nuxt'],
  supabase: { redirect: false },
  vite: {
    plugins: [
      tailwindcss() as any,
    ],
  },
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY,
    public: {
      supabaseUrl: process.env.VITE_SUPABASE_URL || 'http://localhost:54321',
      supabaseKey: process.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key',
      supabase: {
        url: process.env.VITE_SUPABASE_URL || 'http://localhost:54321',
        key: process.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key',
      }
    }
  }
});