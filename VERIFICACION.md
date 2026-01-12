# Guía de Verificación y Detección de Errores

Esta guía te ayudará a probar la aplicación y encontrar errores de diferentes tipos.

## 1. Detección Automática de Errores de Código (TypeScript)

Hemos configurado TypeScript para detectar errores antes de que ejecutes la app.

### Comando de verificación rápida
Ejecuta este comando en tu terminal para buscar errores de tipos (variables mal definidas, props faltantes, etc.) sin construir todo el proyecto:

```bash
npm run type-check
```

Si no ves ningún mensaje de error (o el comando termina silenciosamente), ¡tu código está limpio!

### Verificación completa (Build)
Para asegurarte de que la aplicación se puede construir correctamente para producción:

```bash
npm run build
```

Si este comando falla, te indicará exactamente en qué archivo y línea está el error.

---

## 2. Detección de Errores en Tiempo de Ejecución

Algunos errores solo ocurren cuando usas la aplicación.

1. Inicia el servidor: `npm run dev`
2. Abre la app en Chrome/Edge (`http://localhost:5173`)
3. Abre las **Herramientas de Desarrollador** (Presiona `F12` o `Click Derecho` -> `Inspeccionar`)
4. Ve a la pestaña **Console** (Consola)

### Si ves texto en Rojo 🔴
Son errores críticos. Por ejemplo:
- Fallos de conexión (si EmailJS no está configurado)
- Componentes que fallan al renderizar
- Errores de lógica en JavaScript

### Si ves texto en Amarillo 🟡
Son advertencias. No rompen la app, pero deberías revisarlas (ej: falta una `key` en una lista, o una variable no usada).

---

## 3. Lista de Verificación Manual (QA)

Prueba estos flujos clave para asegurar la calidad:

### 🎨 Temas
- [ ] Cambia a cada uno de los 5 temas.
- [ ] Recarga la página. ¿El tema seleccionado persiste?
- [ ] Verifica que el texto sea legible en todos los temas.

### 🌍 Idioma
- [ ] Cambia de EN a ES.
- [ ] Verifica que TODO el texto cambie (títulos, botones, descripciones).
- [ ] Recarga la página. ¿El idioma persiste?

### 📱 Responsividad (Móvil)
- [ ] Presiona `F12` -> Icono de dispositivo móvil (o `Ctrl+Shift+M`).
- [ ] Abre el menú hamburguesa. ¿Funciona correctamente?
- [ ] Verifica que la grilla de proyectos pase de 3 columnas a 1 columna.

### 📧 Contacto
- [ ] Intenta enviar el formulario vacío. ¿Aparecen errores de validación?
- [ ] Configura EmailJS (ver `EMAILJS_SETUP.md`).
- [ ] Envía un mensaje real. ¿Llega a tu correo? ¿Aparece el mensaje de éxito en la web?

---

## 4. Solución de Problemas Comunes

**Error: `sh: vite: command not found`**
> Solución: Ejecuta `npm install` de nuevo.

**Error: `TS2322: Type 'string' is not assignable to type...`**
> Solución: Tienes un error de tipos. Revisa que estés pasando los datos correctos a tus componentes. Ejecuta `npm run type-check` para ver detalles.

**La página se queda en blanco**
> Solución: Revisa la **Consola** (F12). Probablemente hay un error de importación o una variable `undefined`.
