import { useMemo, useState } from 'react'
import AdminLayout from './AdminLayout'
import { useComplaints } from '../../lib/hooks'
import { SERVICE_TYPES, formatDate, normalizeServiceType } from '../../lib/constants'
import { DATASET_STATUS, toDatasetRows } from '../../lib/dataset'
import { downloadCsv, toCsv } from '../../lib/csv'
import { preprocess } from '../../lib/preprocessing'

// `label` adalah kategori final yang dipilih/ dikonfirmasi responden.
// Rekomendasi Rule-Based tidak pernah dipakai sebagai label.
const DATASET_COLUMNS = ['complaint_text', 'label', 'id', 'experience_date']

export default function Dataset() {
  const { complaints, loading, error } = useComplaints()
  const [categoryFilter, setCategoryFilter] = useState('')
  const [search, setSearch] = useState('')
  const [showTokens, setShowTokens] = useState(false)

  // Hanya data yang sudah divalidasi admin, punya kategori final, dan
  // menyetujui penggunaan data untuk penelitian.
  const dataset = useMemo(() => toDatasetRows(complaints), [complaints])

  const categorizedCount = useMemo(
    () => complaints.filter((c) => normalizeServiceType(c.service_type)).length,
    [complaints],
  )
  const pendingValidation = Math.max(0, categorizedCount - dataset.length)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return dataset.filter((c) => {
      if (categoryFilter && c.service_type !== categoryFilter) return false
      if (q && !c.complaint_text.toLowerCase().includes(q)) return false
      return true
    })
  }, [dataset, categoryFilter, search])

  const perCategory = SERVICE_TYPES.map((category) => ({
    category,
    count: dataset.filter((c) => c.service_type === category).length,
  }))

  // Info cepat untuk sanity check sebelum data dikirim ke Python.
  const avgTokens = useMemo(() => {
    if (rows.length === 0) return 0
    const total = rows.reduce((sum, c) => sum + preprocess(c.complaint_text).length, 0)
    return Math.round(total / rows.length)
  }, [rows])

  return (
    <AdminLayout
      title="Dataset"
      description="Data yang sudah divalidasi admin dan punya kategori final dari responden, siap dipakai sebagai dataset training klasifikasi pengaduan."
    >
      {error && <div className="banner banner--error">{error}</div>}

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__value">{loading ? '–' : dataset.length}</div>
          <div className="stat__label">Baris dataset siap pakai</div>
        </div>
        <div className="stat">
          <div className="stat__value">
            {loading ? '–' : perCategory.filter((p) => p.count > 0).length}
          </div>
          <div className="stat__label">Kelas yang terisi</div>
        </div>
        <div className="stat">
          <div className="stat__value">{loading ? '–' : pendingValidation}</div>
          <div className="stat__label">Berkategori, belum masuk dataset</div>
        </div>
        <div className="stat">
          <div className="stat__value">{avgTokens}</div>
          <div className="stat__label">Rata-rata token setelah preprocessing</div>
        </div>
      </div>

      {pendingValidation > 0 && (
        <div className="banner">
          <strong>{pendingValidation} data berkategori belum masuk dataset.</strong> Dataset hanya
          memuat data dengan status <strong>{DATASET_STATUS}</strong> dan persetujuan penelitian.
          Buka <strong>Data pengaduan</strong> lalu ubah status validasi lewat tombol Detail.
        </div>
      )}

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            Jumlah data per kategori
          </h2>
        </div>
        <div className="sheet__body">
          {dataset.length === 0 ? (
            <div className="empty">Belum ada data tervalidasi yang bisa masuk dataset.</div>
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Kategori</th>
                    <th>Jumlah</th>
                    <th>Porsi</th>
                  </tr>
                </thead>
                <tbody>
                  {perCategory.map((p) => (
                    <tr key={p.category}>
                      <td>{p.category}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{p.count}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {dataset.length === 0
                          ? '0%'
                          : `${Math.round((p.count / dataset.length) * 100)}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <div className="panel toolbar">
        <select
          className="select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter kategori"
        >
          <option value="">Semua kategori</option>
          {SERVICE_TYPES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <input
          className="input grow"
          type="search"
          placeholder="Cari teks pengaduan"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Cari dataset"
        />
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => setShowTokens((v) => !v)}
        >
          {showTokens ? 'Sembunyikan' : 'Tampilkan'} token hasil preprocessing
        </button>
        <button
          type="button"
          className="btn btn--sm"
          disabled={rows.length === 0}
          onClick={() =>
            downloadCsv(
              `sipadu-dataset-${new Date().toISOString().slice(0, 10)}.csv`,
              toCsv(rows, DATASET_COLUMNS),
            )
          }
        >
          Ekspor CSV ({rows.length} baris)
        </button>
      </div>

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            {rows.length} baris ditampilkan
          </h2>
        </div>
        <div className="sheet__body table-wrap">
          {loading ? (
            <div className="empty">Memuat data…</div>
          ) : rows.length === 0 ? (
            <div className="empty">
              {dataset.length === 0
                ? 'Dataset masih kosong. Data masuk setelah responden memilih kategori dan admin memvalidasinya.'
                : 'Tidak ada baris yang cocok dengan filter.'}
            </div>
          ) : (
            <table className="data">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tanggal</th>
                  <th>Teks pengaduan</th>
                  <th>Kategori final</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c, i) => (
                  <tr key={c.id}>
                    <td style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {String(i + 1).padStart(3, '0')}
                    </td>
                    <td>{formatDate(c.experience_date ?? c.submitted_at)}</td>
                    <td style={{ minWidth: 300 }}>
                      {c.complaint_text}
                      {showTokens && (
                        <div className="note" style={{ marginTop: '0.35rem' }}>
                          {preprocess(c.complaint_text).join(' · ')}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="tag tag--pine">{c.service_type}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <div className="banner">
        CSV training memuat kolom <code>complaint_text</code> dan <code>label</code>. Kolom{' '}
        <code>label</code> berisi kategori final yang dipilih responden, bukan rekomendasi
        Rule-Based. Hanya data berstatus <code>{DATASET_STATUS}</code> dan sudah menyetujui
        penelitian yang diekspor.
      </div>
    </AdminLayout>
  )
}
