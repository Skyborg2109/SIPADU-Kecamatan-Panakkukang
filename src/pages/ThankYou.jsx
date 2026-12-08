import { Link } from 'react-router-dom'

export default function ThankYou() {
  return (
    <main className="page">
      <div className="shell--narrow">
        <p className="eyebrow">Pengiriman berhasil</p>
        <h1 className="display-xl" style={{ marginBlock: '0.75rem 1.25rem' }}>
          Terima kasih
        </h1>
        <p className="lede">
          Data pengalaman atau pengaduan Anda telah berhasil dikirim dan akan digunakan sebagai
          data penelitian.
        </p>

        <div className="panel stack" style={{ marginTop: '2rem' }}>
          <p className="note">
            Kategori pengaduan yang Anda pilih ikut tersimpan bersama cerita Anda dan dipakai
            sebagai label dataset penelitian. Rekomendasi kategori dari sistem hanya menjadi saran;
            yang tersimpan adalah pilihan akhir Anda.
          </p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link to="/" className="btn">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  )
}
