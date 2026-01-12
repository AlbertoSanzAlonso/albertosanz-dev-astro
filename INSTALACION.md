# Guía de Instalación y Ejecución

## Instalación desde Terminal Ubuntu/WSL

Abre tu terminal de Ubuntu/WSL y ejecuta los siguientes comandos:

```bash
# 1. Navega al directorio del proyecto
cd ~/projects/albertosanzdev

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

## Usando el Script de Instalación

Alternativamente, puedes usar el script de instalación incluido:

```bash
# 1. Navega al directorio del proyecto
cd ~/projects/albertosanzdev

# 2. Dale permisos de ejecución al script
chmod +x setup.sh

# 3. Ejecuta el script
./setup.sh

# 4. Inicia el servidor de desarrollo
npm run dev
```

## Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo (http://localhost:5173)

# Producción
npm run build        # Construye la aplicación para producción
npm run preview      # Previsualiza el build de producción

# Verificación
npm run type-check   # Verifica los tipos de TypeScript (si está configurado)
```

## Configuración de EmailJS

Antes de que el formulario de contacto funcione, necesitas configurar EmailJS:

1. Lee el archivo `EMAILJS_SETUP.md` para instrucciones detalladas
2. Obtén tus credenciales de [emailjs.com](https://www.emailjs.com/)
3. Actualiza el archivo `src/pages/Contact.tsx` con tus credenciales:
   - Service ID
   - Template ID
   - Public Key

## Personalización

### Editar Proyectos
Edita `src/config/projects.ts` para añadir o modificar tus proyectos.

### Cambiar Enlaces Sociales
Actualiza los enlaces en:
- `src/components/Footer.tsx`
- `src/pages/Contact.tsx`

### Modificar Traducciones
Edita los archivos:
- `src/locales/en.json` (Inglés)
- `src/locales/es.json` (Español)

### Añadir Imágenes de Proyectos
Coloca las imágenes en la carpeta `public/projects/` y actualiza las rutas en `src/config/projects.ts`.

## Solución de Problemas

### Error: "command not found: npm"
Instala Node.js en Ubuntu/WSL:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Error de permisos
Si tienes problemas de permisos, ejecuta:
```bash
sudo chown -R $USER:$USER ~/projects/albertosanzdev
```

### Puerto 5173 ya en uso
Si el puerto está ocupado, Vite automáticamente usará el siguiente disponible (5174, 5175, etc.)

## Despliegue

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Luego arrastra la carpeta 'dist' a netlify.com
```

### GitHub Pages
Configura GitHub Actions o usa `gh-pages`:
```bash
npm install -g gh-pages
npm run build
gh-pages -d dist
```

## Soporte

Si encuentras algún problema, revisa:
- `README.md` - Documentación general
- `EMAILJS_SETUP.md` - Configuración de EmailJS
- Consola del navegador para errores de JavaScript
- Terminal para errores de build

---

¡Disfruta tu nuevo portfolio! 🚀
