'use client'
import { motion } from 'framer-motion'

const metrics = [
  { n: '9', l: 'Módulos integrados' },
  { n: '8', l: 'Tipos de acción por submódulo' },
  { n: '100%', l: 'Auditoría completa' },
  { n: 'JWT', l: 'Autenticación segura por roles' },
]

const mockBars = [40, 65, 50, 80, 60, 90, 75]
const mockNav = ['Dashboard','Finanzas','Abastecimiento','Personas','Rentas','Tránsito','Bienestar','Config.']

export default function Hero() {
  return (
    <section id="inicio" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 6vw 60px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(61,122,138,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(61,122,138,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(61,122,138,0.12) 0%, transparent 70%)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(61,122,138,0.12)', color: '#5ba3b5', border: '1px solid rgba(61,122,138,0.25)', fontSize: 12, fontWeight: 500, padding: '6px 14px', borderRadius: 20, marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Plataforma Municipal Inteligente — v0.1.0-beta
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 800, color: '#e8f4f8', lineHeight: 1.08, marginBottom: 24, letterSpacing: -1.5 }}>
              Gestión pública<br /><span style={{ color: '#3d7a8a' }}>sin fricciones.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}
              style={{ fontSize: 16, color: '#8db4c0', maxWidth: 480, lineHeight: 1.8, marginBottom: 36 }}>
              Sistema ERP vertical para municipalidades chilenas. Unifica personas, empresas, contratos, credenciales y documentos en una sola plataforma con control de acceso granular.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="#modulos" style={{ background: '#3d7a8a', color: '#fff', padding: '13px 28px', borderRadius: 8, textDecoration: 'none', fontWeight: 500, fontSize: 14 }}>Ver módulos →</a>
              <a href="#contacto" style={{ border: '1px solid rgba(61,122,138,0.35)', color: '#8db4c0', padding: '13px 28px', borderRadius: 8, textDecoration: 'none', fontSize: 14 }}>Solicitar demo</a>
            </motion.div>
          </div>

          {/* Dashboard mock */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }}
            style={{ background: '#0d1f28', border: '1px solid rgba(61,122,138,0.2)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}>
            <div style={{ background: '#0f2535', padding: '10px 16px', display: 'flex', gap: 6, alignItems: 'center', borderBottom: '1px solid rgba(61,122,138,0.1)' }}>
              {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
            </div>
            <div style={{ display: 'flex', height: 320 }}>
              <div style={{ width: 140, background: '#070f18', borderRight: '1px solid rgba(61,122,138,0.1)', padding: '16px 0', flexShrink: 0 }}>
                {mockNav.map((item, i) => (
                  <div key={item} style={{ padding: '8px 16px', fontSize: 11, color: i === 0 ? '#5ba3b5' : '#4a7a8a', background: i === 0 ? 'rgba(61,122,138,0.1)' : 'transparent', display: 'flex', alignItems: 'center', gap: 8, borderLeft: i === 0 ? '2px solid #3d7a8a' : '2px solid transparent' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />{item}
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, padding: 20, overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 16 }}>
                  {[['1,247','Solicitudes'],['98.2%','Disponib.'],['43','Usuarios']].map(([n,l]) => (
                    <div key={l} style={{ background: 'rgba(61,122,138,0.08)', borderRadius: 8, padding: '10px 12px', border: '1px solid rgba(61,122,138,0.12)' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: '#e8f4f8' }}>{n}</div>
                      <div style={{ fontSize: 10, color: '#4a7a8a' }}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'rgba(61,122,138,0.05)', borderRadius: 8, padding: 12, border: '1px solid rgba(61,122,138,0.1)', marginBottom: 12 }}>
                  <div style={{ fontSize: 10, color: '#4a7a8a', marginBottom: 8 }}>Actividad mensual</div>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 50 }}>
                    {mockBars.map((h, i) => <div key={i} style={{ flex: 1, borderRadius: '2px 2px 0 0', background: 'linear-gradient(to top, #3d7a8a, #5ba3b5)', height: `${h}%`, opacity: 0.8 }} />)}
                  </div>
                </div>
                {[['JP','María González','Aprobado'],['ML','Carlos Pérez','Pendiente']].map(([init,name,status]) => (
                  <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(61,122,138,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#5ba3b5', fontWeight: 600 }}>{init}</div>
                    <div style={{ flex: 1, fontSize: 10, color: '#8db4c0' }}>{name}</div>
                    <div style={{ fontSize: 9, padding: '2px 8px', borderRadius: 10, color: status === 'Aprobado' ? '#4ade80' : '#fbbf24', background: status === 'Aprobado' ? 'rgba(74,222,128,0.1)' : 'rgba(251,191,36,0.1)' }}>{status}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', marginTop: 60, background: 'rgba(61,122,138,0.06)', borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(61,122,138,0.15)' }}>
          {metrics.map((m, i) => (
            <div key={m.l} style={{ padding: '24px 28px', textAlign: 'center', borderRight: i < metrics.length - 1 ? '1px solid rgba(61,122,138,0.12)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#5ba3b5', marginBottom: 4 }}>{m.n}</div>
              <div style={{ fontSize: 12, color: '#4a7a8a' }}>{m.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
