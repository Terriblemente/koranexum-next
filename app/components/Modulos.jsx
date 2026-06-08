'use client'
import { motion } from 'framer-motion'

const modulos = [
  { icon: '⚙️', name: 'Configuración de Sistema', desc: 'Usuarios, roles, permisos granulares, módulos y submódulos configurables.' },
  { icon: '💰', name: 'Finanzas', desc: 'Gestión presupuestaria, ingresos, egresos y reportes financieros.' },
  { icon: '📦', name: 'Abastecimiento', desc: 'Control de inventario, proveedores y órdenes de compra.' },
  { icon: '👥', name: 'Gestión de Personas', desc: 'Personas, departamentos, áreas, cargos, vínculos y documentos.' },
  { icon: '🏠', name: 'Rentas', desc: 'Patentes, permisos municipales y recaudación de rentas.' },
  { icon: '🚗', name: 'Tránsito y Transporte', desc: 'Registro vehicular, infracciones y permisos de circulación.' },
  { icon: '⚖️', name: 'Justicia Local', desc: 'Causas, denuncias y seguimiento de procesos de justicia vecinal.' },
  { icon: '🛒', name: 'Comercio Electrónico', desc: 'Portal de pagos en línea y tramitación digital para ciudadanos.' },
  { icon: '🤝', name: 'Bienestar', desc: 'Programas sociales, beneficiarios y gestión de subsidios.' },
  { icon: '🪪', name: 'Credencialización', desc: 'Credenciales QR, carnets físicos reasignables y PDF CR80 imprimible.' },
  { icon: '🏢', name: 'Gestión de Empresas', desc: 'Empresas, contratos empresa, contratos persona y documentos.' },
]

const features = [
  { icon: '🔐', title: 'Autenticación JWT con Roles', desc: 'Tokens de acceso y refresh con rotación. Sesiones seguras y control granular por rol.' },
  { icon: '📋', title: 'Auditoría Completa', desc: 'Cada operación queda registrada con usuario, fecha, IP y datos anteriores/nuevos.' },
  { icon: '📧', title: 'Recuperación de Contraseña', desc: 'Flujo OTP por email para recuperación segura sin intervención del administrador.' },
  { icon: '🧭', title: 'Menú Dinámico por Permisos', desc: 'El menú se construye en tiempo real según los permisos del usuario autenticado.' },
  { icon: '🔄', title: 'CI/CD con Jenkins', desc: 'Pipeline automático: build, test y deploy a producción con Gitea como repositorio.' },
  { icon: '📊', title: 'Monitoreo con Grafana', desc: 'Dashboards en tiempo real, alertas y métricas del sistema vía Prometheus.' },
]

export default function Modulos() {
  return (
    <>
      <section id="modulos" style={{ background: '#0d1f28' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="section-label">Módulos del sistema</div>
            <h2>Todo lo que tu municipio<br />necesita, en un solo lugar.</h2>
            <p className="section-desc">Cada módulo cubre un área crítica de la gestión pública, con permisos granulares y flujos de trabajo integrados.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {modulos.map((m, i) => (
              <motion.div key={m.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                style={{ background: '#0f2535', padding: '32px 28px', borderRadius: 12, border: '1px solid rgba(61,122,138,0.12)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontSize: 28, marginBottom: 16 }}>{m.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: '#e8f4f8', marginBottom: 8, lineHeight: 1.3 }}>{m.name}</h3>
                <p style={{ fontSize: 13, color: '#4a7a8a', lineHeight: 1.7 }}>{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="funcionalidades">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="section-label">Funcionalidades</div>
            <h2>Construido para la<br />administración pública.</h2>
            <p className="section-desc">Infraestructura robusta, segura y lista para producción desde el primer día.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {features.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, borderColor: 'rgba(61,122,138,0.35)' }}
                style={{ background: 'rgba(13,35,48,0.6)', border: '1px solid rgba(61,122,138,0.12)', borderRadius: 14, padding: 32 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(61,122,138,0.12)', border: '1px solid rgba(61,122,138,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: 20 }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: '#e8f4f8', marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: '#8db4c0', lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
