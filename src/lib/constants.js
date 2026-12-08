// Lima kategori pengaduan. Nilai ini disimpan di kolom `service_type` dan
// sekaligus menjadi kelas target Linear SVM (tidak ada labeling manual).
export const SERVICE_TYPES = [
  'Administrasi Kependudukan',
  'Pelayanan',
  'Informasi',
  'Waktu Pelayanan',
  'Lainnya',
]

// Contoh singkat per kategori. Dipakai di panduan form pengaduan dan landing
// page supaya warga bisa menebak sendiri sebelum mengisi.
export const SERVICE_TYPE_HINTS = {
  'Administrasi Kependudukan': 'KTP, KK, akta',
  Pelayanan: 'Sikap petugas, prosedur',
  Informasi: 'Persyaratan, informasi layanan',
  'Waktu Pelayanan': 'Keterlambatan, antrean',
  Lainnya: 'Di luar kategori tersebut',
}

// Nilai kategori versi lama dipetakan ke kategori baru supaya data lama tetap
// bisa masuk dataset tanpa menunggu migrasi SQL dijalankan.
const LEGACY_SERVICE_TYPES = {
  'Pelayanan Kecamatan': 'Pelayanan',
  'Surat/Keterangan': 'Pelayanan',
  'Informasi Pelayanan': 'Informasi',
}

export function normalizeServiceType(value) {
  if (!value) return ''
  if (SERVICE_TYPES.includes(value)) return value
  return LEGACY_SERVICE_TYPES[value] ?? ''
}

export const COMPLAINT_STATUS = [
  { value: 'baru', label: 'Baru' },
  { value: 'divalidasi', label: 'Divalidasi' },
  { value: 'ditolak', label: 'Ditolak' },
]

export const DATE_FORMAT_ID = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function nowISO() {
  return new Date().toISOString()
}

export function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return DATE_FORMAT_ID.format(d)
}

export function formatDateTime(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return `${DATE_FORMAT_ID.format(d)} ${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes(),
  ).padStart(2, '0')}`
}
