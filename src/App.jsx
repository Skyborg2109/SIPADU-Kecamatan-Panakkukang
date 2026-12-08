import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import RequireAdmin from './components/RequireAdmin.jsx'
import Landing from './pages/Landing.jsx'
import ComplaintForm from './pages/ComplaintForm.jsx'
import ThankYou from './pages/ThankYou.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import ComplaintList from './pages/admin/ComplaintList.jsx'
import Dataset from './pages/admin/Dataset.jsx'
import Classify from './pages/admin/Classify.jsx'
import Evaluation from './pages/admin/Evaluation.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  // BASE_URL mengikuti `base` di vite.config.js ('/' saat dev,
  // '/SIPADU-Kecamatan-Panakkukang/' di GitHub Pages) supaya route
  // cocok meski aplikasi di-host di sub-path.
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename}>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pengaduan" element={<ComplaintForm />} />
        <Route path="/terima-kasih" element={<ThankYou />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <Dashboard />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/pengaduan"
          element={
            <RequireAdmin>
              <ComplaintList />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/dataset"
          element={
            <RequireAdmin>
              <Dataset />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/klasifikasi"
          element={
            <RequireAdmin>
              <Classify />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/evaluasi"
          element={
            <RequireAdmin>
              <Evaluation />
            </RequireAdmin>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </BrowserRouter>
  )
}
