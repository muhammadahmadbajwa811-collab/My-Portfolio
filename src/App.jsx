import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Atmosphere from './components/Atmosphere'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import BackToTop from './components/BackToTop'
import HomePage from './pages/HomePage'

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'))
const ContactFormPage = lazy(() => import('./pages/ContactFormPage'))

function PageFallback() {
  return (
    <div className="site-shell grid min-h-[50vh] place-items-center pt-28">
      <p className="font-mono text-sm tracking-[0.18em] text-[var(--color-muted)] uppercase">
        Loading...
      </p>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Preloader />
      <Atmosphere />
      <ScrollManager />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="/message" element={<ContactFormPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      <BackToTop />
    </HashRouter>
  )
}
