import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/hooks'
import { isSupabaseConfigured } from '../lib/supabase'

export default function Login() {
  const { login, isAdmin, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  if (loading) {
    return (
      <main className="page">
        <div className="shell--narrow">
          <p className="note">Memeriksa sesi…</p>
        </div>
      </main>
    )
  }

  if (isAdmin) {
    return <Navigate to={location.state?.from ?? '/admin'} replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await login(email.trim(), password)
      navigate(location.state?.from ?? '/admin', { replace: true })
    } catch (err) {
      setError(err.message ?? 'Email atau password salah.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page">
      <div className="shell--narrow">
        <p className="eyebrow">Admin / peneliti</p>
        <h1 className="display-lg" style={{ marginBlock: '0.5rem 1.25rem' }}>
          Masuk untuk mengelola dataset
        </h1>

        {!isSupabaseConfigured && (
          <div className="banner banner--error">
            <strong>Supabase belum dikonfigurasi.</strong> Isi <code>.env</code> dulu sebelum login
            bisa dicoba.
          </div>
        )}

        <form className="sheet" style={{ marginTop: '1.5rem' }} onSubmit={handleSubmit}>
          <div className="sheet__body stack">
            {error && <div className="banner banner--error">{error}</div>}

            <div className="field">
              <label className="field__label" htmlFor="email">
                Email admin
              </label>
              <input
                id="email"
                type="email"
                className="input"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="input"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn" type="submit" disabled={busy || !isSupabaseConfigured}>
              {busy ? 'Memproses…' : 'Masuk'}
            </button>
            <p className="note">
              Akun dibuat di Supabase Dashboard bagian Authentication, lalu email yang sama
              didaftarkan di tabel <code>admins</code>.
            </p>
          </div>
        </form>
      </div>
    </main>
  )
}
