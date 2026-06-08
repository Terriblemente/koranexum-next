'use client'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <>
      <section id="contacto" style={{ background: '#0d1f28', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(61,122,138,0.1) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="section-label" style={{ textAlign: 'center' }}>Contacto</div>
            <h2 style={{ maxWidth: 600, margin: '0 auto 16px', textAlign: 'center' }}>¿Tu municipio listo<br />para el siguiente nivel?</h2>
            <p className="section-desc" style={{ margin: '0 auto 40px', textAlign: 'center' }}>KoraNexum está en desarrollo activo. Contáctanos para conocer el estado actual, solicitar una demo o hablar sobre implementación.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}>
              <a href="mailto:patricio.ahumada@gmail.com" style={{ background: '#3d7a8a', color: '#fff', padding: '14px 32px', borderRadius: 8, textDecoration: 'none', fontWeight: 500, fontSize: 15 }}>✉️ Solicitar demo</a>
              <a href="tel:+56932084888" style={{ border: '1px solid rgba(61,122,138,0.35)', color: '#8db4c0', padding: '14px 32px', borderRadius: 8, textDecoration: 'none', fontSize: 15 }}>📱 +56 9 3208 4888</a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {['React','Node.js','MySQL','Docker','Jenkins','Prometheus','Grafana','JWT','PDFKit','QRCode'].map(t => (
                <span key={t} style={{ background: 'rgba(61,122,138,0.08)', border: '1px solid rgba(61,122,138,0.2)', color: '#4a7a8a', fontSize: 12, fontWeight: 500, padding: '4px 12px', borderRadius: 6 }}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer style={{ background: '#070f18', borderTop: '1px solid rgba(61,122,138,0.1)', padding: '24px 6vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: 'linear-gradient(135deg, #3d7a8a, #5ba3b5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13, color: '#fff' }}>K</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: '#8db4c0' }}>KoraNexum</span>
        </div>
        <p style={{ fontSize: 13, color: '#4a7a8a' }}>© 2026 KoraNexum · Desarrollado por <a href="https://pat.fullstackchile.dev" style={{ color: '#3d7a8a', textDecoration: 'none' }}>Patricio Ahumada</a></p>
        <ul style={{ display: 'flex', gap: 24, listStyle: 'none' }}>
          {[['#modulos','Módulos'],['#funcionalidades','Funcionalidades'],['#contacto','Contacto']].map(([h,l]) => (
            <li key={h}><a href={h} style={{ fontSize: 13, color: '#4a7a8a', textDecoration: 'none' }}>{l}</a></li>
          ))}
        </ul>
      </footer>
    </>
  )
}
