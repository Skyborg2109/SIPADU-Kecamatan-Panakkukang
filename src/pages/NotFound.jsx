import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page">
      <div className="shell--narrow">
        <p className="eyebrow">404</p>
        <h1 className="display-lg" style={{ marginBlock: '0.5rem 1rem' }}>
          Halaman tidak ditemukan
        </h1>
        <p className="lede">Alamat yang Anda buka tidak tersedia.</p>
        <div style={{ marginTop: '1.75rem' }}>
          <Link to="/" className="btn">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  )
}
