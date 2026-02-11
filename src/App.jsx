import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import RouteMeta from './components/SEO/RouteMeta.jsx'
import Home from './pages/Home/Home.jsx'
import Services from './pages/Services/Services.jsx'
import Portfolio from './pages/Portfolio/Portfolio.jsx'
import About from './pages/About/About.jsx'
import Contact from './pages/Contact/Contact.jsx'

function App() {
  const location = useLocation()
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (main) {
      main.focus()
    }
  }, [location.pathname])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  const routeMeta = useMemo(
    () => ({
      '/': {
        title: 'BusinessCorp | Modern Digital Solutions',
        description: 'BusinessCorp delivers web development, mobile apps, and digital strategy services for modern businesses.'
      },
      '/services': {
        title: 'Services | BusinessCorp',
        description: 'Explore BusinessCorp services including web development, UI/UX design, mobile apps, cloud, and cybersecurity.'
      },
      '/portfolio': {
        title: 'Portfolio | BusinessCorp',
        description: 'View BusinessCorp case studies and recent projects across web, mobile, and product design.'
      },
      '/about': {
        title: 'About | BusinessCorp',
        description: 'Learn about BusinessCorp, our story, leadership, and values that drive client success.'
      },
      '/contact': {
        title: 'Contact | BusinessCorp',
        description: 'Contact BusinessCorp for project consultations, partnerships, and support.'
      }
    }),
    []
  )

  const pageMeta = routeMeta[location.pathname] || routeMeta['/']

  return (
    <div className="app">
      {/* <SkipLink /> */}
      <RouteMeta title={pageMeta.title} description={pageMeta.description} />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
