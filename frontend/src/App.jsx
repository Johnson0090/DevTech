import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Programmes from './pages/Programmes'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Schools from './pages/Schools'
import Resources from './pages/Resources'
import ResourceDetail from './pages/ResourceDetail'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'
import {
  AdminLayout,
  AdminLogin,
  Courses as AdminCourses,
  Dashboard,
  Enquiries,
  HeroSlides,
  Notifications,
  Posts as AdminPosts,
  Projects as AdminProjects,
  Registrations,
  Users,
} from './pages/admin'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/schools" element={<Schools />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<ResourceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="registrations" element={<Registrations />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="posts" element={<AdminPosts />} />
          <Route path="hero" element={<HeroSlides />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </>
  )
}
