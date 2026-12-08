export const COMPLAINT_COLUMNS = [
  'id',
  'respondent_name',
  'service_type',
  'suggested_category',
  'recommendation_accepted',
  'complaint_text',
  'experience_date',
  'consent',
  'status',
  'submitted_at',
]

function escapeCsv(value) {
  if (value === null || value === undefined) return ''
  const str = String(value)
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

export function toCsv(rows, columns = COMPLAINT_COLUMNS) {
  const header = columns.join(',')
  const body = rows.map((row) => columns.map((col) => escapeCsv(row[col])).join(','))
  return [header, ...body].join('\n')
}

export function downloadCsv(filename, content) {
  // BOM supaya Excel di Windows membaca karakter Indonesia dengan benar.
  const blob = new Blob([`\uFEFF${content}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
