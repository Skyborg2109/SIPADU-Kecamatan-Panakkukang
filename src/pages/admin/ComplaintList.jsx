import { useMemo, useState } from 'react'
import AdminLayout from './AdminLayout'
import { useComplaints } from '../../lib/hooks'
import {
  COMPLAINT_STATUS,
  SERVICE_TYPES,
  formatDate,
  formatDateTime,
  normalizeServiceType,
} from '../../lib/constants'

function displayCategory(value) {
  return normalizeServiceType(value) || value || ''
}

function ComplaintDetail({ complaint, onClose, onSave, onDelete }) {
  const [draft, setDraft] = useState({
    respondent_name: complaint.respondent_name ?? '',
    complaint_text: complaint.complaint_text,
    experience_date: complaint.experience_date ?? '',
    status: complaint.status,
  })
  const [busy, setBusy] = useState(false)

  const finalCategory = displayCategory(complaint.service_type)
  const suggestedCategory = displayCategory(complaint.suggested_category)
  const legacyCategory =
    Boolean(complaint.service_type) && finalCategory !== complaint.service_type

  async function save() {
    setBusy(true)
    try {
      await onSave(complaint.id, {
        respondent_name: draft.respondent_name.trim() || null,
        complaint_text: draft.complaint_text.trim(),
        experience_date: draft.experience_date || null,
        status: draft.status,
      })
      onClose()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="sheet__body stack-lg">
      <div className="field">
        <span className="field__label">ID data</span>
        <code className="note">{complaint.id}</code>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        <div className="field">
          <span className="field__label">Kategori final responden</span>
          <div>
            {finalCategory ? (
              <span className="tag tag--pine">{finalCategory}</span>
            ) : (
              <span className="tag tag--muted">Tidak diisi (data lama)</span>
            )}
          </div>
          {legacyCategory && (
            <span className="field__hint">
              Nilai lama di database: {complaint.service_type} (dipetakan otomatis).
            </span>
          )}
        </div>

        <div className="field">
          <span className="field__label">Rekomendasi Rule-Based</span>
          <div>
            {suggestedCategory ? (
              <>
                <span className="tag">{suggestedCategory}</span>{' '}
                <span className="note">
                  {complaint.recommendation_accepted === true
                    ? 'diterima responden'
                    : complaint.recommendation_accepted === false
                      ? 'diganti responden'
                      : 'keputusan tidak tercatat'}
                </span>
              </>
            ) : (
              <span className="note">Tidak ada (data lama atau tanpa kata kunci cocok).</span>
            )}
          </div>
        </div>
      </div>

      <span className="field__hint">
        Kategori final tidak diubah admin. Label dataset mengikuti pilihan responden; admin hanya
        memvalidasi status data.
      </span>

      <div className="field">
        <label className="field__label" htmlFor="d-text">
          Isi pengaduan
        </label>
        <textarea
          id="d-text"
          className="textarea"
          value={draft.complaint_text}
          onChange={(e) => setDraft({ ...draft, complaint_text: e.target.value })}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
        }}
      >
        <div className="field">
          <label className="field__label" htmlFor="d-date">
            Tanggal pengalaman
          </label>
          <input
            id="d-date"
            type="date"
            className="input"
            value={draft.experience_date}
            onChange={(e) => setDraft({ ...draft, experience_date: e.target.value })}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="d-status">
            Status validasi
          </label>
          <select
            id="d-status"
            className="select"
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value })}
          >
            {COMPLAINT_STATUS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="d-name">
            Nama / inisial
          </label>
          <input
            id="d-name"
            type="text"
            className="input"
            value={draft.respondent_name}
            onChange={(e) => setDraft({ ...draft, respondent_name: e.target.value })}
          />
        </div>
      </div>

            <p className="note">
              Pengalaman {formatDate(complaint.experience_date) || '-'} · dikirim{' '}
              {formatDateTime(complaint.submitted_at)}
            </p>

      <div className="toolbar">
        <button type="button" className="btn btn--sm" onClick={save} disabled={busy}>
          {busy ? 'Menyimpan…' : 'Simpan perubahan'}
        </button>
        <button type="button" className="btn btn--danger btn--sm" onClick={() => onDelete(complaint)}>
          Hapus data
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
          Tutup
        </button>
      </div>
    </div>
  )
}

export default function ComplaintList() {
  const { complaints, loading, error, updateComplaint, deleteComplaint } = useComplaints()
  const [search, setSearch] = useState('')
  const [serviceFilter, setServiceFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [notice, setNotice] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return complaints.filter((c) => {
      if (q) {
        const haystack = `${c.complaint_text} ${c.service_type ?? ''} ${
          c.suggested_category ?? ''
        } ${c.respondent_name ?? ''}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (serviceFilter && displayCategory(c.service_type) !== serviceFilter) return false
      if (statusFilter && c.status !== statusFilter) return false

      const day = (c.experience_date ?? c.submitted_at ?? '').slice(0, 10)
      if (dateFrom && day < dateFrom) return false
      if (dateTo && day > dateTo) return false
      return true
    })
  }, [complaints, search, serviceFilter, statusFilter, dateFrom, dateTo])

  // Sertakan nilai kategori lama dari database agar data sebelum perubahan
  // daftar kategori tetap bisa difilter setelah dipetakan ke kategori baru.
  const serviceOptions = useMemo(() => {
    const values = new Set(SERVICE_TYPES)
    for (const c of complaints) {
      const category = displayCategory(c.service_type)
      if (category) values.add(category)
    }
    return [...values]
  }, [complaints])

  const selected = complaints.find((c) => c.id === selectedId) ?? null

  async function handleDelete(complaint) {
    const ok = window.confirm(
      'Hapus pengaduan ini dari database? Tindakan ini tidak bisa dibatalkan.',
    )
    if (!ok) return
    await deleteComplaint(complaint.id)
    setSelectedId(null)
    setNotice('Data dihapus.')
  }

  async function handleSave(id, patch) {
    await updateComplaint(id, patch)
    setNotice('Perubahan disimpan.')
  }

  return (
    <AdminLayout
      title="Data pengaduan"
      description="Periksa kategori final responden, rekomendasi Rule-Based, dan validasi status data."
      actions={
        notice && (
          <div className="banner banner--ok" role="status">
            {notice}
          </div>
        )
      }
    >
      {error && <div className="banner banner--error">{error}</div>}

      <div className="panel toolbar">
        <input
          className="input grow"
          type="search"
          placeholder="Cari isi pengaduan, kategori, atau nama"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Cari pengaduan"
        />
        <select
          className="select"
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          aria-label="Filter kategori pengaduan"
        >
          <option value="">Semua kategori</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter status"
        >
          <option value="">Semua status</option>
          {COMPLAINT_STATUS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <div className="daterange">
          <span className="daterange__label">Periode</span>
          <div className="daterange__fields">
            <input
              className="input"
              type="date"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(e) => setDateFrom(e.target.value)}
              aria-label="Tanggal mulai"
            />
            <span className="daterange__sep">s/d</span>
            <input
              className="input"
              type="date"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(e) => setDateTo(e.target.value)}
              aria-label="Tanggal akhir"
            />
          </div>
        </div>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => {
            setSearch('')
            setServiceFilter('')
            setStatusFilter('')
            setDateFrom('')
            setDateTo('')
          }}
        >
          Reset filter
        </button>
      </div>

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            {filtered.length} dari {complaints.length} data
          </h2>
          {selected && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setSelectedId(null)}>
              Tutup detail
            </button>
          )}
        </div>

        {selected ? (
          <ComplaintDetail
            complaint={selected}
            onClose={() => setSelectedId(null)}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        ) : (
          <div className="sheet__body table-wrap">
            {loading ? (
              <div className="empty">Memuat data…</div>
            ) : filtered.length === 0 ? (
              <div className="empty">
                {complaints.length === 0
                  ? 'Belum ada pengaduan masuk.'
                  : 'Tidak ada data yang cocok dengan filter.'}
              </div>
            ) : (
              <table className="data">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Tanggal</th>
                    <th>Kategori</th>
                    <th>Rekomendasi</th>
                    <th>Pengaduan</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c, i) => (
                    <tr key={c.id}>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{i + 1}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>{formatDate(c.experience_date)}</td>
                      <td>
                        {displayCategory(c.service_type) || (
                          <span className="note">tidak diisi</span>
                        )}
                      </td>
                      <td>
                        {c.suggested_category ? (
                          <div className="stack" style={{ gap: '0.2rem' }}>
                            <span className="tag">{displayCategory(c.suggested_category)}</span>
                            <span className="note">
                              {c.recommendation_accepted === true
                                ? 'diterima'
                                : c.recommendation_accepted === false
                                  ? 'diganti'
                                  : '—'}
                            </span>
                          </div>
                        ) : (
                          <span className="note">—</span>
                        )}
                      </td>
                      <td style={{ minWidth: 200 }}>
                        <span className="clamp-2">{c.complaint_text}</span>
                      </td>
                      <td>
                        <span
                          className={
                            c.status === 'divalidasi'
                              ? 'tag tag--pine'
                              : c.status === 'ditolak'
                                ? 'tag tag--sienna'
                                : 'tag'
                          }
                        >
                          {COMPLAINT_STATUS.find((s) => s.value === c.status)?.label ?? c.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => setSelectedId(c.id)}
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </section>

      <p className="note">
        Kategori final berasal dari pilihan responden dan tidak diubah admin. Rekomendasi
        Rule-Based hanya saran; yang dipakai sebagai label dataset adalah kategori final. Data
        tanpa kategori (data lama) tetap tersimpan tetapi tidak masuk dataset. Validasi data lewat
        kolom <strong>Status</strong> di halaman Detail.
      </p>
    </AdminLayout>
  )
}
