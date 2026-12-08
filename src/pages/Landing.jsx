import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SERVICE_TYPES, SERVICE_TYPE_HINTS } from '../lib/constants'

export default function Landing() {
  useEffect(() => {
    document.title = 'SIPADU Panakkukang — Sampaikan Pengalaman dan Keluhan Anda'
  }, [])

  return (
    <main className="page">
      <div className="shell hero">
        <div>
          <p className="eyebrow">Kantor Kecamatan Panakkukang</p>
          <h1 className="display-xl" style={{ marginBlock: '1rem 1.25rem' }}>
            Sampaikan pengalaman
            <br />
            dan keluhan Anda
          </h1>
          <p className="lede">
            Formulir ini digunakan sebagai instrumen penelitian untuk mengumpulkan data pengaduan
            masyarakat terkait pengalaman pelayanan di Kantor Kecamatan Panakkukang.
          </p>

          <div className="stack" style={{ marginTop: '1.75rem' }}>
            <div>
              <Link to="/pengaduan" className="btn btn--accent">
                Sampaikan pengaduan
              </Link>
            </div>
            <p className="note">
              Tidak perlu membuat akun. Pengisian membutuhkan waktu sekitar satu menit. Kalau bingung
              memilih kategori pengaduan, tulis saja pengalamannya — sistem akan merekomendasikan
              kategori, dan Anda tetap memilih kategori akhir.
            </p>
          </div>

          <div className="rule-top" style={{ marginTop: '2.5rem' }}>
            <p className="note">Alur penelitian</p>
            <ul className="flowline" style={{ marginTop: '0.5rem' }}>
              <li>Form</li>
              <li>Database</li>
              <li>Validasi</li>
              <li>Dataset</li>
              <li>TF-IDF</li>
              <li>Linear SVM</li>
              <li>Evaluasi</li>
            </ul>
          </div>
        </div>

        <aside className="hero__aside">
          <div className="hero__formbox panel stack">
            <p className="eyebrow">Sebelum mengisi</p>
            <h2 className="display-lg">Data Anda dipakai untuk penelitian</h2>
            <p className="note">
              Data yang diberikan digunakan untuk keperluan penelitian dan akan diproses secara
              anonim atau terbatas sesuai kebutuhan penelitian. Nama responden bersifat opsional
              dan tidak wajib diisi.
            </p>
          </div>

          <div className="panel stack" style={{ marginTop: '1rem' }}>
            <p className="eyebrow">Kategori pengaduan</p>
            <ul className="stack" style={{ gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {SERVICE_TYPES.map((s) => (
                <li key={s}>
                  <span style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{s}</span>{' '}
                  <span className="note" style={{ fontSize: '0.8rem' }}>
                    {SERVICE_TYPE_HINTS[s]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="note" style={{ marginTop: '1rem' }}>
            Pengaduan resmi tetap disampaikan melalui prosedur Kantor Kecamatan Panakkukang. Situs ini
            hanya untuk keperluan penelitian.
          </p>
        </aside>
      </div>
    </main>
  )
}
