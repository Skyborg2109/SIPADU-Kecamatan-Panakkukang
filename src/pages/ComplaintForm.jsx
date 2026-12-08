import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SERVICE_TYPES, SERVICE_TYPE_HINTS } from '../lib/constants'
import { detectServiceType } from '../lib/serviceType'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const MIN_TEXT = 20

// Jeda singkat supaya rekomendasi tidak dihitung ulang pada setiap ketikan.
const ANALYSIS_DELAY = 450

function describeSubmitError(err) {
  const message = err?.message ?? ''
  if (/suggested_category|recommendation_accepted/.test(message)) {
    return 'Database belum dimigrasi. Jalankan supabase/schema.sql atau file migrasi kategori, lalu coba lagi.'
  }
  // DNS/network gagal sebelum request sampai ke Supabase, misalnya proyek
  // Supabase sedang paused atau hostname proyek tidak lagi tersedia.
  if (
    err?.name === 'AuthRetryableFetchError' ||
    /fetch failed|failed to fetch|network|ENOTFOUND|ERR_NAME_NOT_RESOLVED|load failed/i.test(
      message,
    )
  ) {
    return 'Tidak dapat terhubung ke database penelitian. Periksa koneksi internet dan pastikan proyek Supabase aktif (tidak sedang paused), lalu coba lagi.'
  }
  return message || 'Pengiriman gagal. Coba beberapa saat lagi.'
}

function validate(form) {
  const errors = {}
  const text = form.complaintText.trim()
  if (text.length < MIN_TEXT) {
    errors.complaintText = `Ceritakan sedikit lebih lengkap, minimal ${MIN_TEXT} karakter.`
  }
  if (!form.serviceType) {
    errors.serviceType = 'Pilih kategori pengaduan terlebih dahulu.'
  } else if (!SERVICE_TYPES.includes(form.serviceType)) {
    errors.serviceType = 'Kategori pengaduan tidak dikenali.'
  }
  if (form.experienceDate) {
    const picked = new Date(form.experienceDate)
    if (picked > new Date()) errors.experienceDate = 'Tanggal tidak boleh melebihi hari ini.'
  }
  if (!form.consent) errors.consent = 'Persetujuan diperlukan untuk memakai data sebagai data penelitian.'
  return errors
}

export default function ComplaintForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    respondentName: '',
    serviceType: '',
    complaintText: '',
    experienceDate: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  // Teks yang sudah lewat jeda debounce, dipakai untuk rekomendasi Rule-Based.
  const [analysisText, setAnalysisText] = useState('')
  const [dismissedSuggestion, setDismissedSuggestion] = useState('')
  const analysisTimer = useRef(null)
  const serviceSelectRef = useRef(null)

  const analysis = useMemo(() => detectServiceType(analysisText), [analysisText])
  const textLength = form.complaintText.trim().length
  const textReady = textLength >= MIN_TEXT
  const analysisReady = textReady && analysisText === form.complaintText
  const suggestion = analysisReady ? analysis.value : ''
  const showRecommendation =
    Boolean(suggestion) && !form.serviceType && dismissedSuggestion !== suggestion
  const showNoSuggestion = analysisReady && !suggestion && !form.serviceType

  useEffect(() => () => clearTimeout(analysisTimer.current), [])

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function handleTextChange(e) {
    const value = e.target.value
    setForm((f) => ({ ...f, complaintText: value }))
    setErrors((prev) => ({ ...prev, complaintText: undefined }))
    // Teks berubah berarti rekomendasi lama tidak relevan lagi.
    setDismissedSuggestion('')
    clearTimeout(analysisTimer.current)
    analysisTimer.current = setTimeout(() => setAnalysisText(value), ANALYSIS_DELAY)
  }

  function handleCategoryChange(e) {
    const value = e.target.value
    setForm((f) => ({ ...f, serviceType: value }))
    setErrors((prev) => ({ ...prev, serviceType: undefined }))
    setDismissedSuggestion('')
  }

  function acceptSuggestion() {
    if (!suggestion) return
    setForm((f) => ({ ...f, serviceType: suggestion }))
    setErrors((prev) => ({ ...prev, serviceType: undefined }))
    setDismissedSuggestion('')
  }

  function chooseOtherCategory() {
    // Sembunyikan saran untuk kategori ini, lalu arahkan responden ke select.
    setDismissedSuggestion(suggestion)
    serviceSelectRef.current?.focus()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setSubmitError(null)

    const trimmedText = form.complaintText.trim()
    // Rekomendasi dihitung ulang dari teks final supaya yang tersimpan tetap
    // sesuai isi pengaduan, meskipun debounce belum sempat diperbarui.
    const finalSuggestion = detectServiceType(trimmedText)

    try {
      const { error } = await supabase.from('complaints').insert({
        respondent_name: form.respondentName.trim() || null,
        service_type: form.serviceType,
        suggested_category: finalSuggestion.value || null,
        recommendation_accepted: finalSuggestion.value
          ? finalSuggestion.value === form.serviceType
          : null,
        complaint_text: trimmedText,
        experience_date: form.experienceDate || null,
        consent: form.consent,
        status: 'baru',
      })
      if (error) throw error
      navigate('/terima-kasih')
    } catch (err) {
      setSubmitError(describeSubmitError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page">
      <div className="shell--narrow stack-lg">
        <div>
          <p className="eyebrow">Formulir penelitian</p>
          <h1 className="display-lg" style={{ marginBlock: '0.75rem 0.75rem' }}>
            Ceritakan pengalaman pelayanan Anda
          </h1>
          <p className="lede">
            Tidak perlu akun. Yang paling penting adalah isi pengalaman, karena teks inilah yang
            menjadi data masukan untuk klasifikasi jenis pengaduan.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="banner banner--error">
            <strong>Supabase belum dikonfigurasi.</strong> Salin <code>.env.example</code> menjadi{' '}
            <code>.env</code>, isi URL dan anon key, lalu jalankan ulang <code>npm run dev</code>.
            Form belum bisa dikirim sampai itu diisi.
          </div>
        )}

        {submitError && <div className="banner banner--error">{submitError}</div>}

        <form className="sheet" onSubmit={handleSubmit} noValidate>
          <div className="sheet__body stack-lg">
            <div className="field">
              <label className="field__label" htmlFor="complaintText">
                Isi pengaduan atau pengalaman
              </label>
              <textarea
                id="complaintText"
                className="textarea"
                value={form.complaintText}
                onChange={handleTextChange}
                placeholder="Contoh: Saya sudah mengurus KTP, tetapi prosesnya cukup lama dan saya belum diberi keterangan hingga sekarang."
                aria-invalid={Boolean(errors.complaintText)}
              />
              <div className="rule-top" style={{ paddingTop: '0.5rem' }}>
                <span className="field__hint">
                  Tulis bebas sesuai bahasa sehari-hari.{' '}
                  {form.complaintText.trim().length} karakter.
                </span>
                {errors.complaintText && (
                  <div>
                    <span className="field__error">{errors.complaintText}</span>
                  </div>
                )}
              </div>
            </div>

            {showRecommendation && (
              <div className="service-recommendation" aria-live="polite">
                <p className="eyebrow">Rekomendasi kategori</p>
                <p style={{ margin: 0 }}>
                  Berdasarkan isi pengaduan Anda, kategori yang mungkin sesuai adalah{' '}
                  <strong>{suggestion}</strong>.
                </p>
                <p className="note" style={{ margin: 0 }}>
                  {SERVICE_TYPE_HINTS[suggestion]}
                </p>
                <div className="toolbar">
                  <button type="button" className="btn btn--sm" onClick={acceptSuggestion}>
                    Gunakan kategori ini
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={chooseOtherCategory}
                  >
                    Pilih kategori lain
                  </button>
                </div>
              </div>
            )}

            <div className="field">
              <label className="field__label" htmlFor="serviceType">
                Kategori pengaduan <span className="field__hint">(wajib dipilih)</span>
              </label>
              <select
                id="serviceType"
                ref={serviceSelectRef}
                className="select"
                value={form.serviceType}
                onChange={handleCategoryChange}
                aria-invalid={Boolean(errors.serviceType)}
                aria-required="true"
              >
                <option value="">Pilih kategori…</option>
                {SERVICE_TYPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              {errors.serviceType && <span className="field__error">{errors.serviceType}</span>}

              {showNoSuggestion && (
                <span className="field__hint">
                  Belum ada kata kunci yang cocok. Silakan pilih sendiri kategori yang paling
                  mendekati.
                </span>
              )}

              <span className="field__hint">
                Rekomendasi di atas hanya saran. Kategori yang Anda pilih di sini yang disimpan
                sebagai label dataset penelitian.
              </span>

              {form.serviceType && (
                <ul className="service-picked">
                  <li>
                    <strong>{form.serviceType}</strong>
                    <span>{SERVICE_TYPE_HINTS[form.serviceType]}</span>
                  </li>
                </ul>
              )}

              {!form.serviceType && (
                <div className="service-guide">
                  <table>
                    <caption>Panduan kategori</caption>
                    <thead>
                      <tr>
                        <th scope="col">Kategori</th>
                        <th scope="col">Contoh / cakupan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SERVICE_TYPES.map((s) => (
                        <tr key={s}>
                          <td>{s}</td>
                          <td>{SERVICE_TYPE_HINTS[s]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="experienceDate">
                Tanggal pengalaman pelayanan
              </label>
              <input
                id="experienceDate"
                type="date"
                className="input"
                value={form.experienceDate}
                onChange={update('experienceDate')}
                aria-invalid={Boolean(errors.experienceDate)}
              />
              {errors.experienceDate && (
                <span className="field__error">{errors.experienceDate}</span>
              )}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="respondentName">
                Nama atau inisial <span className="field__hint">(opsional)</span>
              </label>
              <input
                id="respondentName"
                type="text"
                className="input"
                value={form.respondentName}
                onChange={update('respondentName')}
                placeholder="boleh dikosongkan"
              />
              <span className="field__hint">
                Nama tidak diperlukan untuk analisis, jadi boleh dikosongkan untuk menjaga
                kerahasiaan.
              </span>
            </div>

            <div className="field">
              <label className="checkbox">
                <input type="checkbox" checked={form.consent} onChange={update('consent')} />
                <span>
                  Saya bersedia memberikan data ini untuk digunakan sebagai data penelitian.
                </span>
              </label>
              {errors.consent && <span className="field__error">{errors.consent}</span>}
            </div>
          </div>

          <div className="sheet__head" style={{ borderBottom: 'none', borderTop: '1px solid var(--rule)' }}>
            <button
              className="btn btn--accent"
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
            >
              {submitting ? 'Mengirim…' : 'Kirim pengaduan'}
            </button>
            <span className="note">Data disimpan di database penelitian.</span>
          </div>
        </form>
      </div>
    </main>
  )
}
