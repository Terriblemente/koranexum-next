'use client'
import { useState, useEffect } from 'react'

const links = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#funcionalidades', label: 'Funcionalidades' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(7,15,24,0.98)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(61,122,138,0.18)' : '1px solid transparent',
      padding: '0 6vw', height: 68,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.3s'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 8, background: 'linear-gradient(135deg, #3d7a8a, #5ba3b5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: '#fff' }}>K</div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#e8f4f8' }}>KoraNexum</span>
      </div>
      <ul style={{ display: 'flex', gap: 32, listStyle: 'none', alignItems: 'center' }}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} style={{ textDecoration: 'none', color: '#8db4c0', fontSize: 14, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#e8f4f8'}
              onMouseLeave={e => e.target.style.color = '#8db4c0'}
            >{l.label}</a>
          </li>
        ))}
        <li>
          <a href="#contacto" style={{ background: 'rgba(61,122,138,0.2)', color: '#5ba3b5', border: '1px solid rgba(61,122,138,0.4)', padding: '8px 20px', borderRadius: 6, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>Solicitar demo</a>
        </li>
      </ul>
    </nav>
  )
}
