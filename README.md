# albertosanz-dev-astro

Clon exacto y optimizado para SEO del portfolio profesional de **albertosanzdev** construido con **Astro 5**, **React**, y **Tailwind CSS**.

## 🚀 Mejoras de SEO y Rendimiento

- ⚡ **SSG (Static Site Generation)**: Cero HTML vacío. Todo el contenido y las fichas de proyectos vienen pre-renderizados en el servidor.
- 🌍 **Internacionalización Real (i18n)**: Rutas dedicadas `/es/` y `/en/` con etiquetas `<link rel="alternate" hreflang="...">` automáticas y sitemap multilingüe.
- 🎯 **Metadata y Open Graph Dinámico**: Meta tags, Twitter Cards e imágenes Open Graph personalizadas por ruta y por idioma.
- 📊 **Datos Estructurados (Schema.org / JSON-LD)**: Schema tipo `Person` y `WebSite` para indexación de Google y motores de búsqueda con IA.
- 🎨 **5 Temas estilo IDE**: VS Code Dark+, Monokai, Dracula, GitHub Dark y Nord con inyección de variables CSS en `<head>` para evitar parpadeos (FOUC).
- 📧 **Formulario de Contacto**: Integrado con EmailJS en una isla React interactiva (`client:visible`).
- 🤖 **robots.txt y sitemap-index.xml**: Generación automática mediante `@astrojs/sitemap`.

## 🛠️ Stack Tecnológico

- **Framework**: [Astro 5](https://astro.build/)
- **Componentes Interactivos**: React 18
- **Estilos**: Tailwind CSS
- **Sitemap & SEO**: `@astrojs/sitemap`
- **Email**: EmailJS (`@emailjs/browser`)

## 💻 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción (SSG)
npm run build

# Previsualizar el build
npm run preview
```

## ⚙️ Variables de Entorno

Crea un archivo `.env` en la raíz (ver `.env.example`):

```env
PUBLIC_EMAILJS_SERVICE_ID=tu_service_id
PUBLIC_EMAILJS_TEMPLATE_ID=tu_template_id
PUBLIC_EMAILJS_PUBLIC_KEY=tu_public_key
```
