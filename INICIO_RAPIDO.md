# 🚀 Guía Rápida de Inicio

## ⚠️ IMPORTANTE: Ejecuta estos comandos desde tu terminal de Ubuntu/WSL

**NO uses PowerShell, CMD o Windows Terminal con perfil de Windows.**

### Paso 1: Abre tu Terminal de Ubuntu

Busca y abre **"Ubuntu"** o **"Ubuntu 24.04"** desde el menú de inicio de Windows.

### Paso 2: Navega al Proyecto

```bash
cd ~/projects/albertosanzdev
```

### Paso 3: Instala las Dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:
- React, React DOM, React Router
- TypeScript y tipos
- Tailwind CSS
- i18next (internacionalización)
- EmailJS
- Vite y plugins

**Tiempo estimado:** 1-3 minutos dependiendo de tu conexión a internet.

### Paso 4: Inicia el Servidor de Desarrollo

```bash
npm run dev
```

Verás algo como esto:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Paso 5: Abre en tu Navegador

Abre tu navegador y ve a: **http://localhost:5173**

---

## 🎨 Probando las Funcionalidades

### Cambiar Tema
1. Haz clic en el selector de tema en la barra de navegación (icono con emoji)
2. Selecciona entre los 5 temas disponibles:
   - ⚡ VS Code Dark+
   - 🎨 Monokai
   - 🧛 Dracula
   - 🐙 GitHub Dark
   - ❄️ Nord

### Cambiar Idioma
1. Haz clic en el botón de idioma (EN/ES) en la barra de navegación
2. El contenido cambiará instantáneamente

### Navegar por las Páginas
- **Home** (`/`) - Hero section con animaciones
- **About** (`/about`) - Skills y valores
- **Projects** (`/projects`) - Grid de proyectos
- **Contact** (`/contact`) - Formulario de contacto

---

## 📧 Configurar EmailJS (Opcional)

Para que el formulario de contacto funcione:

1. Lee el archivo `EMAILJS_SETUP.md` para instrucciones detalladas
2. Crea una cuenta en [emailjs.com](https://www.emailjs.com/)
3. Obtén tus credenciales (Service ID, Template ID, Public Key)
4. Edita `src/pages/Contact.tsx` y reemplaza:
   ```typescript
   const serviceId = 'YOUR_SERVICE_ID';
   const templateId = 'YOUR_TEMPLATE_ID';
   const publicKey = 'YOUR_PUBLIC_KEY';
   ```

---

## 🛠️ Comandos Útiles

```bash
# Detener el servidor
Ctrl + C

# Reiniciar el servidor
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

---

## 🎯 Personalización Rápida

### Editar Proyectos
Abre `src/config/projects.ts` y modifica el array de proyectos.

### Cambiar Enlaces Sociales
Edita:
- `src/components/Footer.tsx` (líneas 40-60)
- `src/pages/Contact.tsx` (líneas 150-200)

### Modificar Traducciones
Edita:
- `src/locales/en.json` (Inglés)
- `src/locales/es.json` (Español)

---

## ❓ Solución de Problemas

### "npm: command not found"
Instala Node.js en Ubuntu:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Puerto 5173 ocupado
Vite usará automáticamente el siguiente puerto disponible (5174, 5175, etc.)

### Errores de TypeScript
Son normales durante el desarrollo. El servidor seguirá funcionando.

### Cambios no se reflejan
1. Guarda el archivo
2. El navegador se recargará automáticamente (Hot Module Replacement)

---

## 🚀 ¡Listo!

Tu portfolio está funcionando. Ahora puedes:
- ✅ Ver la aplicación en http://localhost:5173
- ✅ Probar los 5 temas diferentes
- ✅ Cambiar entre inglés y español
- ✅ Navegar por las 4 páginas
- ✅ Personalizar el contenido

**¡Disfruta tu nuevo portfolio profesional!** 🎉
