import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Advantages from './components/Advantages.jsx'
import Contact from './components/Contact.jsx'
import '../src/styles/global.css'
import '../src/styles/navbar.css'
import '../src/styles/hero.css'
import '../src/styles/about.css'
import '../src/styles/projects.css'
import '../src/styles/advantages.css'
import '../src/styles/contact.css'

export default function App() {
  const [theme, setTheme] = useState('light')
  const cursorRef = useRef(null)

  // Theme init — default light, no auto-detect
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const initial = saved === 'dark' ? 'dark' : 'light'
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const bar = document.querySelector('.scroll-progress')
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight
        const p = h > 0 ? window.scrollY / h : 0
        bar.style.transform = `scaleX(${p})`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll reveal — IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Cursor glow — desktop only
  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return

    let raf = null
    const onMove = (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
        }
        raf = null
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      const btn = document.querySelector('.back-to-top')
      if (btn) {
        if (window.scrollY > 400) btn.classList.add('is-visible')
        else btn.classList.remove('is-visible')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Scroll progress bar */}
      <div className="scroll-progress" />

      {/* Ambient background blobs */}
      <div className="ambient-bg">
        <div className="ambient-blob ambient-blob-1" />
        <div className="ambient-blob ambient-blob-2" />
      </div>

      {/* Cursor glow */}
      <div className="cursor-glow" ref={cursorRef} />

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Advantages />
        <Contact />
      </main>
    </>
  )
}
