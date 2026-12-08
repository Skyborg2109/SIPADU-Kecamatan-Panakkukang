// Implementasi Linear SVM (hinge loss, one-vs-rest) versi JavaScript.
//
// Catatan jujur: ini implementasi ringkas supaya halaman Klasifikasi dan
// Evaluasi bisa berjalan tanpa service Python. Untuk hasil skripsi final,
// pipeline resmi (preprocessing + TF-IDF + Linear SVM) sebaiknya dijalankan
// dengan scikit-learn di Python. Lihat folder `python/` dan prd.md bagian 15.

const DEFAULT_PARAMS = {
  epochs: 30,
  learningRate: 0.01,
  lambda: 1e-4,
  seed: 42,
}

function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function trainLinearSvm(X, y, labels, options = {}) {
  const params = { ...DEFAULT_PARAMS, ...options }
  const n = X.length
  const d = n > 0 ? X[0].length : 0
  const rand = mulberry32(params.seed)

  // Inisialisasi bobot per kelas (one-vs-rest): w positif = kelas tsb.
  const weights = labels.map(() => new Float64Array(d))
  const bias = new Float64Array(labels.length)

  const index = X.map((_, i) => i)
  const epoch = () => {
    for (let i = index.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[index[i], index[j]] = [index[j], index[i]]
    }
  }

  for (let e = 0; e < params.epochs; e++) {
    epoch()
    // Learning rate decay sederhana agar konvergen.
    const lr = params.learningRate / (1 + e * 0.02)
    for (const i of index) {
      const xi = X[i]
      const yi = y[i]
      const scores = new Float64Array(labels.length)
      for (let c = 0; c < labels.length; c++) {
        let s = bias[c]
        const w = weights[c]
        for (let j = 0; j < d; j++) {
          if (xi[j] !== 0) s += w[j] * xi[j]
        }
        scores[c] = s
      }
      // Margin: kelas benar harus menang telak dengan margin >= 1.
      for (let c = 0; c < labels.length; c++) {
        const target = c === yi ? 1 : -1
        const w = weights[c]
        for (let j = 0; j < d; j++) {
          if (xi[j] === 0) continue
          if (target * scores[c] < 1) {
            w[j] += lr * (target * xi[j] - params.lambda * w[j])
          } else {
            w[j] -= lr * params.lambda * w[j]
          }
        }
        if (target * scores[c] < 1) bias[c] += lr * target
      }
    }
  }

  return { weights, bias, labels, params }
}

// Mengembalikan label terpilih beserta margin antara skor tertinggi dan
//runner-up. Margin absol tidak berarti apa-apa untuk one-vs-rest, jadi yang
// ditampilkan adalah jarak ke pesaing terdekat.
export function predict(model, vector) {
  const scores = new Array(model.labels.length)
  for (let c = 0; c < model.labels.length; c++) {
    let s = model.bias[c]
    const w = model.weights[c]
    for (let j = 0; j < vector.length; j++) {
      if (vector[j] !== 0) s += w[j] * vector[j]
    }
    scores[c] = s
  }

  let bestIndex = 0
  for (let c = 1; c < scores.length; c++) {
    if (scores[c] > scores[bestIndex]) bestIndex = c
  }

  let runnerUp = -Infinity
  for (let c = 0; c < scores.length; c++) {
    if (c !== bestIndex && scores[c] > runnerUp) runnerUp = scores[c]
  }

  return {
    label: model.labels[bestIndex],
    score: scores[bestIndex],
    margin: scores.length > 1 ? scores[bestIndex] - runnerUp : scores[bestIndex],
    scores,
  }
}

export function evaluate(yTrue, yPred, labels) {
  const matrix = labels.map(() => labels.map(() => 0))
  const indexOf = new Map(labels.map((l, i) => [l, i]))
  for (let i = 0; i < yTrue.length; i++) {
    const a = indexOf.get(yTrue[i])
    const b = indexOf.get(yPred[i])
    if (a === undefined || b === undefined) continue
    matrix[a][b] += 1
  }

  const perClass = labels.map((label, i) => {
    let tp = matrix[i][i]
    let fp = 0
    let fn = 0
    for (let k = 0; k < labels.length; k++) {
      if (k !== i) {
        fp += matrix[k][i]
        fn += matrix[i][k]
      }
    }
    const support = tp + fn
    const precision = tp + fp === 0 ? 0 : tp / (tp + fp)
    const recall = support === 0 ? 0 : tp / support
    const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall)
    return { label, support, precision, recall, f1 }
  })

  const total = yTrue.length
  const correct = matrix.reduce(
    (acc, row, i) => acc + row.filter((_, j) => i === j).reduce((a, b) => a + b, 0),
    0,
  )
  const avg = (key) =>
    perClass.length === 0 ? 0 : perClass.reduce((a, c) => a + c[key], 0) / perClass.length

  return {
    matrix,
    labels,
    perClass,
    accuracy: total === 0 ? 0 : correct / total,
    precision: avg('precision'),
    recall: avg('recall'),
    f1: avg('f1'),
    total,
    correct,
  }
}

export function kFoldSplit(n, k, seed = 42) {
  const indices = Array.from({ length: n }, (_, i) => i)
  const rand = mulberry32(seed)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  const folds = Array.from({ length: k }, () => [])
  indices.forEach((idx, pos) => folds[pos % k].push(idx))
  return folds
}

export function crossValidate(X, y, labels, k = 5, options = {}) {
  const folds = kFoldSplit(X.length, k, options.seed ?? 42)
  const yPred = new Array(X.length).fill(null)

  for (const fold of folds) {
    const testSet = new Set(fold)
    const trainIdx = []
    const testIdx = []
    for (let i = 0; i < X.length; i++) (testSet.has(i) ? testIdx : trainIdx).push(i)
    if (trainIdx.length === 0 || testIdx.length === 0) continue

    const model = trainLinearSvm(
      trainIdx.map((i) => X[i]),
      trainIdx.map((i) => y[i]),
      labels,
      options,
    )
    for (const i of testIdx) {
      yPred[i] = predict(model, X[i]).label
    }
  }

  return evaluate(
    y.map((index) => labels[index]),
    yPred,
    labels,
  )
}
