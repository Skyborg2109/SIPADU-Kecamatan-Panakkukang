import { useMemo, useState } from 'react'
import AdminLayout from './AdminLayout'
import { useComplaints } from '../../lib/hooks'
import { SERVICE_TYPES } from '../../lib/constants'
import { toDatasetRows } from '../../lib/dataset'
import { preprocessAndVectorize } from '../../lib/preprocessing'
import { crossValidate } from '../../lib/svm'

const K = 5

function percent(value) {
  return `${(value * 100).toFixed(1)}%`
}

export default function Evaluation() {
  const { complaints, loading } = useComplaints()
  const [k, setK] = useState(K)

  const { result, labels, size, minPerClass, error } = useMemo(() => {
    const dataset = toDatasetRows(complaints)
    const labels = SERVICE_TYPES.filter((l) => dataset.some((c) => c.service_type === l))

    if (dataset.length === 0 || labels.length < 2) {
      return {
        result: null,
        labels,
        size: dataset.length,
        minPerClass: 0,
        error:
          labels.length < 2
            ? 'Evaluasi butuh minimal dua kategori terisi agar confusion matrix punya makna.'
            : 'Belum ada data tervalidasi. Validasi data lewat halaman Data pengaduan terlebih dahulu.',
      }
    }

    const { matrix } = preprocessAndVectorize(dataset.map((c) => c.complaint_text))
    const y = dataset.map((c) => labels.indexOf(c.service_type))
    // Fold tidak boleh melebihi jumlah data.
    const foldCount = Math.min(k, dataset.length)
    const minPerClass = Math.min(
      ...labels.map((l) => dataset.filter((c) => c.service_type === l).length),
    )
    return {
      result: crossValidate(matrix, y, labels, foldCount),
      labels,
      size: dataset.length,
      minPerClass,
      error: null,
    }
  }, [complaints, k])

  return (
    <AdminLayout
      title="Evaluasi model"
      description="Confusion matrix dan metrik klasifikasi dari cross-validation pada dataset tervalidasi."
    >
      {error && <div className="banner banner--error">{error}</div>}

      {result && minPerClass < 10 && (
        <div className="banner">
          <strong>Dataset masih terlalu kecil untuk hasil yang sah.</strong> Kategori paling sedikit
          punya {minPerClass} data. Pada jumlah ini setiap fold cross-validation hampir tidak
          berisi contoh untuk tiap kelas, sehingga metrik bisa keluar 0% walau model sudah benar
          pada data latih. Kumpulkan lebih banyak data per kategori sebelum memakai angka ini di
          skripsi.
        </div>
      )}

      {result && (
        <>
          <div className="panel toolbar">
            <label htmlFor="kfold" className="field__label">
              Jumlah fold
            </label>
            <select
              id="kfold"
              className="select"
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
            >
              {[2, 3, 5, 10].map((n) => (
                <option key={n} value={n}>
                  {n}-fold
                </option>
              ))}
            </select>
            <span className="note">
              {size} data tervalidasi · {labels.length} kategori · linear SVM one-vs-rest
            </span>
          </div>

          <div className="stat-grid">
            {[
              ['Accuracy', result.accuracy],
              ['Precision (macro)', result.precision],
              ['Recall (macro)', result.recall],
              ['F1-Score (macro)', result.f1],
            ].map(([name, value]) => (
              <div className="stat" key={name}>
                <div className="stat__value">{percent(value)}</div>
                <div className="stat__label">{name}</div>
              </div>
            ))}
          </div>

          <section className="sheet">
            <div className="sheet__head">
              <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
                Confusion matrix
              </h2>
              <span className="note">
                {result.correct} benar dari {result.total} prediksi
              </span>
            </div>
            <div className="sheet__body table-wrap">
              <table className="matrix">
                <thead>
                  <tr>
                    <th>Aktual \ Prediksi</th>
                    {result.labels.map((l) => (
                      <th key={l}>{l}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.labels.map((actual, i) => (
                    <tr key={actual}>
                      <th scope="row">{actual}</th>
                      {result.labels.map((predicted, j) => (
                        <td key={predicted} className={i === j ? 'diag' : 'off'}>
                          {result.matrix[i][j]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="sheet">
            <div className="sheet__head">
              <h2 className="display-lg" style={{ fontSize: '1.3rem' }}>
                Metrik per kategori
              </h2>
            </div>
            <div className="sheet__body table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Kategori</th>
                    <th>Support</th>
                    <th>Precision</th>
                    <th>Recall</th>
                    <th>F1</th>
                  </tr>
                </thead>
                <tbody>
                  {result.perClass.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{row.support}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{percent(row.precision)}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{percent(row.recall)}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{percent(row.f1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {loading && <div className="empty">Memuat dataset…</div>}

      <div className="banner">
        Angka di halaman ini dihitung ulang di browser memakai implementasi Linear SVM ringkas
        sebagai alat bantu. Nilai final untuk pengujian harus berasal dari pipeline Python
        (scikit-learn + Sastrawi) terhadap dataset yang sama.
      </div>
    </AdminLayout>
  )
}
