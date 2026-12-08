import { normalizeServiceType } from './constants'

// Data baru hanya masuk dataset setelah admin menandai statusnya "Divalidasi"
// (lihat COMPLAINT_STATUS di constants.js). Ini memisahkan data mentah yang
// masih perlu dicek dari data yang layak dipakai untuk penelitian.
export const DATASET_STATUS = 'divalidasi'

// Mengembalikan baris yang layak menjadi dataset Linear SVM:
// - punya teks pengaduan,
// - kategori final sudah diisi responden (dan sudah dinormalisasi),
// - responden menyetujui datanya dipakai untuk penelitian,
// - admin sudah memvalidasi data.
//
// Kolom `label` adalah alias dari `service_type` untuk kebutuhan ekspor CSV.
// Rekomendasi Rule-Based (`suggested_category`) tidak pernah dipakai di sini.
export function toDatasetRows(complaints) {
  return (complaints ?? [])
    .filter((c) => c && typeof c.complaint_text === 'string' && c.complaint_text.trim())
    .map((c) => {
      const category = normalizeServiceType(c.service_type)
      return { ...c, service_type: category, label: category }
    })
    .filter(
      (c) => c.service_type && c.consent === true && c.status === DATASET_STATUS,
    )
}
