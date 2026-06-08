# Estado del proyecto — KoraNexum Landing (koranexum.cl)

## Información general
- **Tecnología:** Next.js 14 + React 18 + Framer Motion
- **Puerto local:** 5175
- **Dominio objetivo:** koranexum.cl
- **Deploy:** Docker (Next.js standalone) + Nginx en VPS

---

## Completado
- Proyecto Next.js 14 con App Router
- SEO completo: title, description, keywords, Open Graph, Twitter Card, robots, canonical URL
- Fuentes optimizadas con next/font/google (Syne + Inter)
- Dockerfile multistage con output standalone
- docker-compose.yml con puerto 5175
- Navbar transparente con glassmorphism al scroll
- Sección Hero con dashboard mock animado y métricas
- Sección Módulos con 11 cards (todos los módulos de KoraNexum)
- Sección Funcionalidades con 6 cards
- Sección CTA/Contacto con stack tecnológico
- Footer con link al portafolio del desarrollador
- Contenedor corriendo en localhost:5175

---

## Pendiente
- Comprar dominio koranexum.cl en NIC Chile (~$5.000 CLP/año)
- Contratar VPS en Contabo (~$5 USD/mes, Ubuntu 22.04)
- Configurar Nginx en VPS con dominio koranexum.cl
- Configurar SSL/HTTPS con Let's Encrypt (Certbot)
- Subir proyecto al VPS y levantar con Docker
- Agregar capturas reales del sistema (reemplazar dashboard mock)
- Conectar botón de demo a email real
- Agregar sitemap.xml y robots.txt
- Agregar favicon con logo K definitivo
- Subir código a GitHub/Gitea
- Linkear desde portafolio hacia este dominio

---

## Módulos en landing
| Módulo | Estado en sistema |
|---|---|
| Configuración de Sistema | ✅ Completo |
| Gestión de Personas | ✅ Completo |
| Gestión de Empresas | ✅ Completo |
| Credencialización | ⏳ Frontend pendiente |
| Finanzas | ⏳ Pendiente |
| Abastecimiento | ⏳ Pendiente |
| Rentas | ⏳ Pendiente |
| Tránsito y Transporte | ⏳ Pendiente |
| Justicia Local | ⏳ Pendiente |
| Comercio Electrónico | ⏳ Pendiente |
| Bienestar | ⏳ Pendiente |

---

## Comandos útiles
```bash
cd ~/koranexum-next
docker compose up -d
docker logs koranexum-next-koranexum-web-1 -f
docker compose down && docker compose up -d --build
```
