---
title: "Cómo diseñé CustodiApp: una fuente única de verdad para la coparentalidad"
description: "Cómo construí CustodiApp con React 19, Node.js Serverless y Neon PostgreSQL: calendario basado en reglas, doble aprobación en base de datos, auth con scrypt y sincronización offline."
pubDate: 2026-12-14
author: "Alberto Sanz"
authorRole: "Full-Stack Developer | Backend & IA"
tags: ["React, Node.js, PostgreSQL, Neon, Serverless, Arquitectura, Full-Stack"]
featured: true
image: "/solo asanzdev transparente.webp"
imageAlt: "Cómo diseñé CustodiApp: una fuente única de verdad para la coparentalidad"
---

Cuando dos progenitores separados o divorciados gestionan custodias, cambios de días, notas escolares y pagos de manutención a través de mensajes sueltos y hojas de cálculo, el margen para la ambigüedad y el desgaste es enorme.
Por eso construí **CustodiApp** ([custodiapp.online](https://custodiapp.online)): una plataforma digital de coparentalidad y gestión de custodia pensada para reemplazar el seguimiento manual por un registro compartido, auditable y validado por ambas partes.
## Qué resuelve el producto
- **Calendario de custodia basado en reglas:** distribución semanal automatizada, fines de semana alternos anclados a una fecha de referencia configurable, festivos nacionales en España (con reglas opcionales de puente), días lectivos y periodos vacacionales alternos anuales (Verano, Semana Santa y Navidad).
- **Gobernanza de doble aprobación:** cualquier solicitud de cambio de custodia (con intercambio directo o compensación de días) o modificación de reglas familiares exige la aprobación explícita de ambos progenitores (`me` y `mom`) antes de aplicarse al calendario.
- **Libro de manutención y gastos:** registro de pagos con concepto, importe, estado (Pagado / Pendiente), confirmación por parte del receptor, filtrado anual y exportación a CSV/JSON.
- **Notas diarias, fotos y recordatorios:** anotaciones por día para recogidas, citas médicas y eventos compartidos, con notificaciones por correo electrónico.
## Decisiones técnicas que más disfruté diseñar
1. **Consentimiento mutuo modelado directamente en PostgreSQL:** En `db/schema.sql`, el estado bipartito vive en la propia capa de datos (`approved_me` / `approved_mom` en `change_requests`, `pending_settings` en JSONB dentro de `families` y `confirmed_by_receiver` en `payments`). Así, ningún progenitor puede alterar de forma unilateral los acuerdos ni el historial financiero.
2. **Aislamiento estricto por familia y emparejamiento por token:** Cada consulta en `/api/data.js` y `/api/family.js` se filtra por el `family_id` del usuario autenticado. El segundo progenitor se vincula mediante un token de invitación UUID de un solo uso (`?invite=<token>`) que asigna automáticamente su rol en el espacio compartido.
3. **Autenticación y criptografía propia sin dependencias:** En `api/_lib/auth.js` implementé hashing de contraseñas con `scrypt` y *salts* por usuario, verificación en tiempo constante con `timingSafeEqual`, JWTs stateless firmados con HMAC-SHA256 y tokens de recuperación de contraseña con expiración de 1 hora enviados por SMTP (`Nodemailer`).
4. **Sincronización en doble capa y resiliencia offline:** El cliente (`React 19` + `Vite`) mantiene estado inmediato en `localStorage` —permitiendo incluso operación 100 % offline con `VITE_OFFLINE_ONLY=true`— mientras reconcilia `custody_days`, `change_requests`, `payments` y `families.settings` contra **Neon Serverless PostgreSQL** al montar, al recuperar el foco de la ventana y mediante *polling* cada 20 segundos en pestaña activa.
