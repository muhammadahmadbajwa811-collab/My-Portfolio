import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Starfield from './components/Starfield'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import HomePage from './pages/HomePage'

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'))

function PageFallback() {
  return (
    <div className="site-shell grid min-h-[50vh] place-items-center pt-28">
      <p className="font-mono text-sm tracking-[0.2em] text-slate-500 uppercase">Loading...</p>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Preloader />
      <Starfield />
      <ScrollManager />

      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,rgba(18,18,30,0.28),rgba(0,0,0,0.88)_70%)]" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
