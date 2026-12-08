import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/hooks'
import { isSupabaseConfigured } from '../lib/supabase'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const inAdmin = pathname.startsWith('/admin')
  const isPublic = pathname === '/' || pathname === '/pengaduan' || pathname === '/terima-kasih'

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <header className="masthead">
      <div className="shell masthead__inner">
        <Link to="/" className="wordmark">
          <span className="wordmark__seal" aria-hidden="true" />
          <span className="wordmark__text">
            SIPADU <span>Panakkukang</span>
          </span>
        </Link>

        <nav className="navlinks" aria-label="Navigasi utama">
          {inAdmin ? (
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
              Keluar
            </button>
          ) : (
            <>
              {isPublic &&
                (pathname === '/' ? (
                  <NavLink to="/pengaduan">Sampaikan pengaduan</NavLink>
                ) : (
                  <NavLink to="/">Kembali ke beranda</NavLink>
                ))}
              {!isSupabaseConfigured && <span className="tag tag--muted">Supabase belum diisi</span>}
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
