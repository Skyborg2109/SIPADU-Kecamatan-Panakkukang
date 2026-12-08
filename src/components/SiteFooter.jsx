import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        SIPADU Panakkukang — instrumen penelitian pengumpulan data pengaduan masyarakat.
        <br />
        Situs ini adalah alat pengumpulan data untuk penelitian, bukan kanal pengaduan resmi.
        Pengaduan resmi tetap disampaikan melalui prosedur Kantor Kecamatan Panakkukang.{' '}
        <Link to="/login">Masuk sebagai admin</Link>
      </div>
    </footer>
  )
}
