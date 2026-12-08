import { NavLink } from 'react-router-dom'
import { toDatasetRows } from '../../lib/dataset'
import { useComplaints } from '../../lib/hooks'

const items = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/pengaduan', label: 'Data pengaduan', key: 'total' },
  { to: '/admin/dataset', label: 'Dataset', key: 'dataset' },
  { to: '/admin/klasifikasi', label: 'Klasifikasi' },
  { to: '/admin/evaluasi', label: 'Evaluasi model' },
]

export default function AdminLayout({ title, description, actions, children }) {
  const { complaints, loading } = useComplaints()

  const counts = {
    total: loading ? null : complaints.length,
    dataset: loading ? null : toDatasetRows(complaints).length,
  }

  return (
    <main className="page">
      <div className="shell admin-grid">
        <nav className="side-nav" aria-label="Navigasi dashboard">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.label}
              {item.key && counts[item.key] !== null && (
                <span className="count">{counts[item.key]}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="stack-lg">
          <header className="stack" style={{ gap: '0.5rem' }}>
            <h1 className="display-lg">{title}</h1>
            {description && <p className="lede">{description}</p>}
            {actions}
          </header>
          {children}
        </div>
      </div>
    </main>
  )
}
