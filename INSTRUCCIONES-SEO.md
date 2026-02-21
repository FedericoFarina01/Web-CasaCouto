# Instrucciones para Optimizar SEO después de subir al Hosting

## ✅ Ya implementado en el sitio:

1. **Meta tags completos** (title, description, keywords, Open Graph, Twitter Cards)
2. **Datos estructurados JSON-LD** para LocalBusiness (ayuda con búsquedas locales)
3. **robots.txt** - indica a los motores qué pueden rastrear
4. **sitemap.xml** - ayuda a los motores a indexar todas las páginas
5. **.htaccess** - optimizaciones de rendimiento (compresión GZIP, caché)

## 📋 Tareas IMPORTANTES después de subir al hosting:

### 1. Actualizar URLs
- En `index.html`, reemplazar `https://www.casacouto.com.ar/` con tu dominio real
- Actualizar también en `sitemap.xml`

### 2. Crear imagen Open Graph
- Crear una imagen `og-image.jpg` (1200x630px) y subirla a la carpeta `public/`
- Esta imagen aparecerá cuando compartas el sitio en redes sociales

### 3. Instalar Certificado SSL (HTTPS)
- Conseguir SSL gratuito con Let's Encrypt (muchos hostings lo ofrecen gratis)
- Después, descomentar las líneas de HTTPS en `.htaccess` (líneas 21-25)

### 4. Registrar el sitio en:
- **Google Search Console**: https://search.google.com/search-console
  - Verificar propiedad del sitio
  - Enviar el sitemap.xml
  - Monitorear indexación y errores
  
- **Google My Business**: https://www.google.com/business/
  - Crear perfil del negocio
  - Agregar fotos, horarios, ubicación
  - Esto ayuda a aparecer en Google Maps y búsquedas locales
  
- **Bing Webmaster Tools**: https://www.bing.com/webmasters
  - Similar a Google Search Console

### 5. Optimizaciones adicionales:
- **Velocidad**: Usa herramientas como:
  - Google PageSpeed Insights: https://pagespeed.web.dev/
  - GTmetrix: https://gtmetrix.com/
  
- **Imágenes**: Asegúrate que todas las imágenes estén optimizadas (comprimidas)

- **Coordenadas GPS exactas**: En `index.html` (líneas 50-52), actualizar las coordenadas con las exactas de tu negocio

### 6. Crear perfil en redes sociales (si no existe):
- Facebook Business
- Instagram Business
- Agregar los links en el footer del sitio

### 7. Monitorear analytics:
- Instalar Google Analytics 4 para ver el tráfico del sitio
- Código de seguimiento va en el `<head>` del HTML

## 📱 Verificaciones post-lanzamiento:

1. Verificar que el sitio se vea bien en móviles
2. Probar todos los links y formularios
3. Verificar que el mapa de Google funcione correctamente
4. Probar el botón de WhatsApp
5. Verificar que las imágenes de los catálogos se carguen correctamente

## 🔍 Keywords principales ya incluidas:
- materiales eléctricos
- iluminación
- Casa Couto
- Gerli
- cables eléctricos
- luminarias LED
- Avellaneda

## 💡 Consejos adicionales:
- Mantener el contenido actualizado
- Agregar un blog si es posible (aumenta SEO)
- Pedir reseñas a clientes en Google My Business
- Compartir el sitio en redes sociales regularmente
