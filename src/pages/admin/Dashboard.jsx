import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from './AdminLayout'
import { useComplaints } from '../../lib/hooks'
import {
  SERVICE_TYPES,
  formatDate,
  normalizeServiceType,
  todayISO,
} from '../../lib/constants'
import { downloadCsv, toCsv } from '../../lib/csv'

export default function Dashboard() {
  const { complaints, loading, error } = useComplaints()

  const today = todayISO()
  const total = complaints.length
  const categorized = complaints.filter((c) => normalizeServiceType(c.service_type)).length
  const uncategorized = total - categorized
  const accepted = complaints.filter((c) => c.recommendation_accepted === true).length
  const replaced = complaints.filter((c) => c.recommendation_accepted === false).length
  const todayCount = useMemo(
    () => complaints.filter((c) => c.submitted_at?.slice(0, 10) === today).length,
    [complaints, today],
  )

  const perCategory = SERVICE_TYPES.map((category) => ({
    category,
    count: complaints.filter((c) => normalizeServiceType(c.service_type) === category).length,
  }))
  const max = Math.max(1, ...perCategory.map((p) => p.count))

  return (
    <AdminLayout
      title="Dashboard"
      description="Ringkasan jumlah data, sebaran kategori final, keputusan atas rekomendasi Rule-Based, dan dataset siap pakai untuk training Linear SVM."
    >
      {error && <div className="banner banner--error">{error}</div>}

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__value">{loading ? '–' : total}</div>
          <div className="stat__label">Total pengaduan terkumpul</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : categorized}</div>
          <div className="stat__label">Sudah ada kategori</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : uncategorized}</div>
          <div className="stat__label">Tanpa kategori (data lama)</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : accepted}</div>
          <div className="stat__label">Menerima rekomendasi</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : replaced}</div>
          <div className="stat__label">Mengganti rekomendasi</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : todayCount}</div>
          <div className="stat__label">Masuk hari ini</div>
        </div>
      </div>

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            Sebaran kategori
          </h2>
          <span className="note">Jumlah data per kategori final responden</span>
        </div>
        <div className="sheet__body">
          {total === 0 && !loading ? (
            <div className="empty">
              Belum ada pengaduan masuk.{' '}
              <Link to="/pengaduan">Buka form publik</Link> untuk mencoba mengirim data.
            </div>
          ) : (
            <div className="stack">
              {perCategory.map((row) => (
                <div key={row.category} className="stack" style={{ gap: '0.3rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                    <span style={{ fontSize: '0.88rem' }}>{row.category}</span>
                    <span className="note" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {row.count}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: 'rgba(18,48,40,0.07)',
                      borderRadius: 999,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${(row.count / max) * 100}%`,
                        background: row.count > 0 ? 'var(--pine)' : 'transparent',
                        transition: 'width 240ms ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            Pengaduan terbaru
          </h2>
          <Link to="/admin/pengaduan" className="btn btn--ghost btn--sm">
            Kelola data
          </Link>
        </div>
        <div className="sheet__body table-wrap">
          {complaints.length === 0 ? (
            <div className="empty">Belum ada data.</div>
          ) : (
            <table className="data">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Kategori final</th>
                  <th>Pengaduan</th>
                </tr>
              </thead>
              <tbody>
                {complaints.slice(0, 5).map((c) => {
                  const category = normalizeServiceType(c.service_type)
                  return (
                    <tr key={c.id}>
                      <td>{formatDate(c.experience_date ?? c.submitted_at)}</td>
                      <td>
                        {category ? (
                          <span className="tag tag--pine">{category}</span>
                        ) : (
                          <span className="tag tag--muted">Tanpa kategori</span>
                        )}
                      </td>
                      <td>
                        <span className="clamp-2">{c.complaint_text}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            Ekspor data mentah
          </h2>
        </div>
        <div className="sheet__body stack">
          <p className="note">
            Ekspor CSV dipakai sebagai bahan awal preprocessing Python: case folding, tokenisasi,
            stopword removal, stemming, TF-IDF, lalu Linear SVM.
          </p>
          <div>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() =>
                downloadCsv(
                  `sipadu-pengaduan-${new Date().toISOString().slice(0, 10)}.csv`,
                  toCsv(complaints),
                )
              }
              disabled={complaints.length === 0}
            >
              Unduh semua pengaduan (CSV)
            </button>
          </div>
        </div>
      </section>
    </AdminLayout>
  )
}
