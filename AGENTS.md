# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Proyecto

Sitio web estático (SPA) para **Casa Couto**, un comercio de materiales eléctricos e iluminación en Gerli, Buenos Aires.

## Stack

- HTML5, CSS3, JavaScript vanilla (sin frameworks ni build tools)
- Bootstrap 5.3 vía CDN (grilla, navbar, cards)
- Font Awesome 6 vía CDN (íconos)
- Formspree para el formulario de contacto (el endpoint `TU_FORM_ID` en `index.html` debe reemplazarse con el ID real de Formspree)

## Arquitectura

Sitio single-page: todo el contenido está en `index.html` con secciones navegables por scroll. No hay router ni múltiples páginas.

### Archivos clave

- `index.html` — Documento principal con todas las secciones (navbar, hero, nosotros, catálogos, contacto, ubicación, footer, botón WhatsApp)
- `css/styles.css` — Estilos propios. Paleta definida como CSS custom properties en `:root` (--color-primario, --color-secundario, etc.)
- `js/main.js` — Toda la lógica JS: carga dinámica de catálogos, scroll suave, navbar activa según sección visible, animaciones fade-in con IntersectionObserver
- `data/catalogos.json` — Fuente de datos para la sección Catálogos. Cada entrada tiene: `nombre`, `descripcion`, `imagen`, `url`. El JS lee este archivo y renderiza cards automáticamente

### Cómo agregar/quitar catálogos

Editar `data/catalogos.json`. No es necesario tocar HTML ni JS. Cada objeto debe tener los 4 campos (`nombre`, `descripcion`, `imagen`, `url`). La URL apunta al catálogo externo del proveedor.

## Desarrollo local

Abrir `index.html` directamente en el navegador **no funciona** para la carga de catálogos (fetch a JSON falla con `file://`). Usar un servidor local:

```
# Python
python -m http.server 8000

# Node.js (si tiene npx)
npx serve .

# VS Code: extensión Live Server
```

## Datos del comercio

- **Dirección**: Camino Gral. Belgrano 801, Gerli
- **WhatsApp**: 5491166545887 (links usan `wa.me/5491166545887`)
- **Email**: casacouto@yahoo.com.ar
- **Horarios**: L-V 9:00-13:00 y 15:00-18:30 / Sáb 9:00-13:00 / Dom cerrado

## Pendientes

- Reemplazar `TU_FORM_ID` en el form de contacto con el endpoint real de Formspree
- Reemplazar la URL del iframe de Google Maps con un embed real (buscar la dirección en Google Maps > Compartir > Incorporar mapa)
- Agregar imagen de fondo real del local en `img/hero-bg.jpg` (actualmente el hero usa solo el gradient como fallback)
- Reemplazar catálogos de ejemplo en `data/catalogos.json` con los reales
- Definir hosting (GitHub Pages, Netlify, etc.)
