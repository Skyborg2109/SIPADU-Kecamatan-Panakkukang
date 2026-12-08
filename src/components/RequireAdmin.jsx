import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/hooks'
import { isSupabaseConfigured } from '../lib/supabase'

export default function RequireAdmin({ children }) {
  const { isAdmin, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <main className="page">
        <div className="shell">
          <p className="note">Memeriksa sesi admin…</p>
        </div>
      </main>
    )
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="page">
        <div className="shell--narrow">
          <h1 className="display-lg">Supabase belum dikonfigurasi</h1>
          <p className="lede rule-top">
            Isi <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> di file{' '}
            <code>.env</code>, lalu jalankan ulang dev server. Nilai di{' '}
            <code>.env.example</code> hanya placeholder.
          </p>
        </div>
      </main>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
