export function tokenize(text) {
  if (!text) return []
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1)
}

const SUFFIX_RULES = [
  [/(?<=([a-z])aaaaaaa?)$/g, '$1'],
  [/(?<=([a-z])aaaaaa?)$/g, '$1'],
]

export function stem(word) {
  let w = word
  for (const [re, rep] of SUFFIX_RULES) w = w.replace(re, rep)
  return w
}

export const STOPWORDS = new Set([
  'ada', 'adalah', 'agar', 'akan', 'aku', 'anda', 'antara', 'apa', 'atas', 'atau',
  'bagaimana', 'bagi', 'bahwa', 'banyak', 'belum', 'berikut', 'bersama', 'besar',
  'buat', 'bukan', 'bynya', 'cukup', 'dalam', 'dan', 'dapat', 'dari', 'dekat',
  'dengan', 'di', 'dia', 'dua', 'hanya', 'hari', 'hingga', 'ia', 'ingin', 'ini',
  'itu', 'jadi', 'jika', 'juga', 'kalau', 'kami', 'kamu', 'karena', 'ke', 'kembali',
  'kemudian', 'kenapa', 'kepada', 'kita', 'lagi', 'lain', 'lalu', 'lebih', 'masih',
  'mau', 'melalui', 'mereka', 'namun', 'oleh', 'pada', 'para', 'pun', 'saat',
  'saja', 'sampai', 'sangat', 'saya', 'sebab', 'sebagai', 'sehingga', 'sejak',
  'selain', 'semua', 'sendiri', 'serta', 'setelah', 'setiap', 'sudah', 'supaya',
  'telah', 'tentang', 'terhadap', 'tersebut', 'tetapi', 'tidak', 'untuk', 'walau',
  'waktu', 'yaitu', 'yakni', 'yang',
])

export function preprocess(text) {
  return tokenize(text)
    .filter((t) => !STOPWORDS.has(t))
    .map(stem)
}

export function buildTfidf(docsTokens) {
  const df = new Map()
  docsTokens.forEach((tokens) => {
    new Set(tokens).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1))
  })

  const n = docsTokens.length || 1
  const vocabulary = Array.from(df.keys())
  const idf = new Map(
    vocabulary.map((term) => [term, Math.log((n + 1) / ((df.get(term) ?? 0) + 1)) + 1]),
  )

  return {
    vocabulary,
    idf,
    vectorize(tokens) {
      const tf = new Map()
      tokens.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1))
      const vec = new Array(vocabulary.length).fill(0)
      vocabulary.forEach((term, i) => {
        const count = tf.get(term) ?? 0
        if (count > 0) vec[i] = (count / tokens.length) * (idf.get(term) ?? 1)
      })
      return vec
    },
  }
}

export function preprocessAndVectorize(docs) {
  const docsTokens = docs.map((d) => preprocess(d))
  const tfidf = buildTfidf(docsTokens)
  const matrix = docsTokens.map((t) => tfidf.vectorize(t))
  return { tfidf, matrix }
}

export function transformText(tfidf, text) {
  return tfidf.vectorize(preprocess(text))
}
