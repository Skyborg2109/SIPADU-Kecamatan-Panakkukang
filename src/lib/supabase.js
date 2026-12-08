import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

// Nilai placeholder dari .env.example dianggap belum dikonfigurasi,
// supaya banner peringatan tampil dan tombol kirim nonaktif.
const isPlaceholder = (v) => !v || v.startsWith('your-') || v.includes('your-project-ref')

export const isSupabaseConfigured = !isPlaceholder(url) && !isPlaceholder(anonKey)

export const supabase = createClient(url || 'http://localhost', anonKey || 'public-anon-key', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
})
