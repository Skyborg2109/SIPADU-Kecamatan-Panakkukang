import { SERVICE_TYPES } from './constants'

// Deteksi kategori pengaduan dari isi cerita dengan kamus kata kunci.
//
// Ini BUKAN model Linear SVM dan bukan penentu label. Fungsi ini hanya
// memberi rekomendasi; kategori final tetap dipilih responden dan disimpan
// di kolom `service_type`. Rekomendasi tidak boleh dipakai otomatis sebagai
// label dataset.
//
// Kata kunci spesifik (akta, paspor, antrean) berbobot tinggi karena nilainya
// unik. Kata umum (pelayanan, surat) berbobot rendah supaya tidak menebak
// semua teks sebagai "Pelayanan".

const KEYWORDS = {
  'Administrasi Kependudukan': [
    { term: 'ktp', weight: 3 },
    { term: 'kartu tanda', weight: 3 },
    { term: 'e ktp', weight: 3 },
    { term: 'kk', weight: 3 },
    { term: 'kartu keluarga', weight: 3 },
    { term: 'akta', weight: 3 },
    { term: 'paspor', weight: 3 },
    { term: 'nik', weight: 2 },
    { term: 'domisili', weight: 3 },
    { term: 'pindah', weight: 2 },
    { term: 'mutasi', weight: 2 },
    { term: 'kia', weight: 2 },
    { term: 'kependudukan', weight: 3 },
    { term: 'pendaftaran', weight: 1 },
  ],
  Pelayanan: [
    { term: 'pelayanan kecamatan', weight: 3 },
    { term: 'loket', weight: 3 },
    { term: 'samsat', weight: 3 },
    { term: 'musrenbang', weight: 3 },
    { term: 'bansos', weight: 3 },
    { term: 'rusunawa', weight: 3 },
    { term: 'non adminduk', weight: 3 },
    { term: 'nonadminduk', weight: 3 },
    { term: 'help desk', weight: 3 },
    { term: 'sikap', weight: 2 },
    { term: 'tidak ramah', weight: 3 },
    { term: 'kurang ramah', weight: 3 },
    { term: 'tidak sopan', weight: 3 },
    { term: 'kurang sopan', weight: 3 },
    { term: 'cuek', weight: 2 },
    { term: 'berbelit', weight: 3 },
    { term: 'prosedur', weight: 2 },
    { term: 'petugas', weight: 1 },
    { term: 'pengaduan', weight: 2 },
    { term: 'pelayanan', weight: 2 },
    { term: 'surat pengantar', weight: 3 },
    { term: 'surat keterangan', weight: 3 },
    { term: 'surat rekomendasi', weight: 3 },
    { term: 'surat permohonan', weight: 3 },
    { term: 'surat tugas', weight: 3 },
    { term: 'surat', weight: 2 },
    { term: 'keterangan', weight: 2 },
    { term: 'disposisi', weight: 3 },
    { term: 'legalisir', weight: 3 },
    { term: 'blanko', weight: 3 },
    { term: 'materai', weight: 3 },
    { term: 'tanda tangan', weight: 1 },
  ],
  Informasi: [
    { term: 'informasi', weight: 3 },
    { term: 'info', weight: 2 },
    { term: 'persyaratan', weight: 3 },
    { term: 'syarat', weight: 2 },
    { term: 'jam layanan', weight: 3 },
    { term: 'jam buka', weight: 3 },
    { term: 'progres', weight: 3 },
    { term: 'kejelasan', weight: 3 },
    { term: 'tidak jelas', weight: 2 },
    { term: 'kurang jelas', weight: 3 },
    { term: 'nanya', weight: 1 },
    { term: 'tanya', weight: 1 },
  ],
  'Waktu Pelayanan': [
    { term: 'keterlambatan', weight: 4 },
    { term: 'kelambatan', weight: 4 },
    { term: 'lambat', weight: 3 },
    { term: 'terlambat', weight: 4 },
    { term: 'lama', weight: 3 },
    { term: 'antre', weight: 4 },
    { term: 'antrean', weight: 4 },
    { term: 'antri', weight: 4 },
    { term: 'antrian', weight: 4 },
    { term: 'menunggu', weight: 3 },
    { term: 'tunggu', weight: 2 },
    { term: 'molor', weight: 3 },
    { term: 'berhari hari', weight: 3 },
    { term: 'berbulan bulan', weight: 3 },
    { term: 'proses', weight: 1 },
  ],
  Lainnya: [],
}

// Skor minimum agar tebakan dipakai. Satu kata kunci berbobot 2 (mis. hanya
// "pelayanan") belum cukup karena terlalu umum.
const CONFIDENT_SCORE = 3

const MAX_HITS_PER_TERM = 2

function normalize(text) {
  return ` ${String(text ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `
}

function countHits(haystack, term) {
  // Terima bentuk berimbuhan "-nya" yang umum di cerita warga, misalnya
  // "prosedurnya", "petugasnya", atau "antreannya".
  const re = new RegExp(` ${term}(?:nya)? `, 'g')
  const hits = haystack.match(re)
  return hits ? hits.length : 0
}

/**
 * Tebakan kategori pengaduan dari teks pengaduan.
 * Mengembalikan { value, score, matches, alternatives }.
 * `value` kosong string bila tidak ada keyword yang cukup kuat.
 */
export function detectServiceType(text) {
  const haystack = normalize(text)
  if (haystack.trim() === '') {
    return { value: '', score: 0, matches: [], alternatives: [] }
  }

  const ranked = SERVICE_TYPES.map((value) => {
    let score = 0
    const matches = []
    for (const { term, weight } of KEYWORDS[value] ?? []) {
      const hits = countHits(haystack, term)
      if (hits === 0) continue
      score += weight * Math.min(hits, MAX_HITS_PER_TERM)
      matches.push(term)
    }
    return { value, score, matches }
  }).sort((a, b) => b.score - a.score)

  const [best] = ranked
  const confident = best.score >= CONFIDENT_SCORE
  const alternatives = ranked.filter((r) => r.score > 0 && r.value !== best.value)

  return {
    value: confident ? best.value : '',
    score: best.score,
    matches: confident ? best.matches : [],
    alternatives: confident ? alternatives.slice(0, 2) : alternatives.slice(0, 3),
  }
}
