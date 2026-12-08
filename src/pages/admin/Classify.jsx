import { useMemo, useState } from 'react'
import AdminLayout from './AdminLayout'
import { useComplaints } from '../../lib/hooks'
import { SERVICE_TYPES } from '../../lib/constants'
import { toDatasetRows } from '../../lib/dataset'
import { preprocess, preprocessAndVectorize, transformText } from '../../lib/preprocessing'
import { predict, trainLinearSvm } from '../../lib/svm'

export default function Classify() {
  const { complaints, loading } = useComplaints()
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)

  const dataset = useMemo(() => toDatasetRows(complaints), [complaints])

  const training = useMemo(() => {
    const labels = SERVICE_TYPES.filter((l) => dataset.some((c) => c.service_type === l))
    if (dataset.length === 0 || labels.length === 0) return null
    const { tfidf, matrix } = preprocessAndVectorize(dataset.map((c) => c.complaint_text))
    const model = trainLinearSvm(
      matrix,
      dataset.map((c) => labels.indexOf(c.service_type)),
      labels,
    )
    return { tfidf, model, size: dataset.length, labels }
  }, [dataset])

  function run() {
    if (!training || text.trim().length < 5) return
    const vector = transformText(training.tfidf, text)
    const { label, margin, scores } = predict(training.model, vector)
    const ranked = training.labels
      .map((l, i) => ({ label: l, score: scores[i] }))
      .sort((a, b) => b.score - a.score)
    setResult({ label, margin, ranked, tokens: preprocess(text) })
  }

  return (
    <AdminLayout
      title="Klasifikasi"
      description="Uji model Linear SVM yang dilatih dari dataset tervalidasi di halaman Dataset."
    >
      <ol className="steps">
        {['Text preprocessing', 'TF-IDF', 'Linear SVM', 'Classification'].map((step) => (
          <li key={step} className={result ? 'done' : ''}>
            {step}
          </li>
        ))}
      </ol>

      {!training ? (
        <div className="empty">
          {loading
            ? 'Memuat dataset…'
            : 'Belum ada data tervalidasi. Validasi data lewat halaman Data pengaduan (status Divalidasi) sebelum menjalankan klasifikasi.'}
        </div>
      ) : (
        <p className="note">
          Model dilatih ulang di browser dari {training.size} data tervalidasi pada{' '}
          {training.labels.length} kategori. Coefficients dihitung ulang setiap dataset berubah.
        </p>
      )}

      <section className="sheet">
        <div className="sheet__head">
          <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
            Masukkan pengaduan
          </h2>
        </div>
        <div className="sheet__body stack">
          <div className="field">
            <label className="field__label" htmlFor="classify-text">
              Contoh teks yang akan diklasifikasikan
            </label>
            <textarea
              id="classify-text"
              className="textarea"
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setResult(null)
              }}
              placeholder="Contoh: Saya sudah mengurus KK tetapi prosesnya sangat lama."
              style={{ minHeight: 130 }}
            />
          </div>

          <div className="toolbar">
            <button
              type="button"
              className="btn"
              onClick={run}
              disabled={!training || text.trim().length < 5}
            >
              Klasifikasikan
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setText('')
                setResult(null)
              }}
            >
              Reset
            </button>
          </div>

          {result && (
            <div className="panel stack result-block">
              <p className="eyebrow">Kategori pengaduan</p>
              <div className="result-label">{result.label}</div>
              <p className="note">
                Margin terhadap kategori berikutnya {result.margin.toFixed(3)}. Margin kecil
                artinya model kurang yakin pada teks ini.
              </p>

              <div className="stack" style={{ gap: '0.3rem' }}>
                {result.ranked.slice(0, 3).map((r) => (
                  <div
                    key={r.label}
                    style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}
                  >
                    <span style={{ fontSize: '0.85rem' }}>{r.label}</span>
                    <span className="note" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {r.score.toFixed(3)}
                    </span>
                  </div>
                ))}
              </div>

              {result.tokens.length > 0 && (
                <p className="note">
                  Token: {result.tokens.slice(0, 12).join(' · ')}
                  {result.tokens.length > 12 && ' …'}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="banner">
        Halaman ini memakai implementasi Linear SVM ringkas di JavaScript supaya demo berjalan
        tanpa server. Untuk angka skripsi yang sah, jalankan pipeline Python dengan scikit-learn
        dan Sastrawi terhadap CSV hasil ekspor di halaman Dataset.
      </div>
    </AdminLayout>
  )
}
