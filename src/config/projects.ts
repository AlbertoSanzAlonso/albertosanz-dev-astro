// Project data - easily editable
export interface Project {
    id: number | string;
    title: string;
    titleEs: string;
    description: string;
    descriptionEs: string;
    technologies: string[];
    image: string;
    demoUrl: string;
    githubUrl: string;
    details?: string;
    detailsEs?: string;
    category: 'Full Stack' | 'Frontend' | 'Backend';
}

export const projects: Project[] = [
    {
        id: 10,
        title: 'CustodiApp',
        titleEs: 'CustodiApp',
        description: 'Digital co-parenting, custody scheduling, and child-support management platform built to eliminate ambiguity and manual tracking between separated or divorced parents.',
        descriptionEs: 'Plataforma digital de coparentalidad, planificación de custodia y gestión de manutención diseñada para eliminar la ambigüedad y el seguimiento manual entre progenitores separados o divorciados.',
        technologies: ['React 19', 'Vite', 'Node.js', 'PostgreSQL (Neon)', 'Vercel', 'Nodemailer', 'Node crypto'],
        image: '/projects/custodiapp.png',
        demoUrl: 'https://custodiapp.online',
        githubUrl: '#',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    CustodiApp is a digital co-parenting, custody scheduling, and child-support management platform built to eliminate ambiguity, miscommunication, and manual tracking between separated or divorced parents. It replaces scattered messages and spreadsheets with a shared, auditable source of truth where custody rules, schedule swaps, daily notes, and support payments are mutually validated and synchronized across both parents' devices.
                </p>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Rule-Based Custody Calendar:</strong> Automated weekly custody distribution, alternating weekends anchored to a configurable reference date, Spanish national holidays (with optional weekend-bridging rules), school-day indicators, and annual alternating vacation periods (Summer, Easter, Christmas).</li>
                        <li><strong>Dual-Approval Governance:</strong> Custody change requests (with compensation tracking or direct day swaps) and family rule updates require explicit approval from both parents (<code>me</code> and <code>mom</code> roles) before being applied to the shared calendar.</li>
                        <li><strong>Child Support & Expense Ledger:</strong> Payment tracking with concept, amount, status (Paid / Pending), receiver confirmation (<code>confirmed_by_receiver</code>), yearly filtering, and CSV/JSON export.</li>
                        <li><strong>Daily Notes, Photos & Event Reminders:</strong> Per-day annotations and photo attachments for pickups, medical appointments, and shared family events, backed by email notifications.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, Vite, JavaScript (ES Modules), Custom CSS, Fetch API Client (<code>src/lib/api.js</code>).</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Node.js Serverless Functions (<code>/api/auth.js</code>, <code>/api/family.js</code>, <code>/api/data.js</code>, <code>/api/send-email.js</code>), Neon Serverless PostgreSQL (<code>@neondatabase/serverless</code>), Nodemailer, Node crypto.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Database & Infrastructure</h5>
                            <p class="text-sm">PostgreSQL (Neon), Vercel Serverless Functions, <code>localStorage</code> persistence & offline-only mode (<code>VITE_OFFLINE_ONLY</code>), SMTP (<code>smtp.dondominio.com</code>).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>End-to-End Family Isolation & Tokenized Pairing:</strong> Every database query in <code>/api/data.js</code> and <code>/api/family.js</code> is scoped by the authenticated user's <code>family_id</code> membership. Parents link accounts via single-use UUID invitation tokens (<code>?invite=&lt;token&gt;</code>) that automatically bind the second parent's role (<code>me</code> / <code>mom</code>) to the shared family workspace.</li>
                        <li><strong>Zero-Dependency Custom Auth & Crypto:</strong> Authentication in <code>api/_lib/auth.js</code> implements <code>scrypt</code> password hashing with per-user salts, constant-time <code>timingSafeEqual</code> verification, and stateless HMAC-SHA256 JWTs—plus 1-hour expiring <code>password_resets</code> tokens delivered via SMTP.</li>
                        <li><strong>Dual-Layer Sync & Offline Resilience:</strong> <code>src/App.jsx</code> maintains an immediate local state in <code>localStorage</code> (supporting full offline operation when <code>VITE_OFFLINE_ONLY=true</code>) while continuously reconciling <code>custody_days</code>, <code>change_requests</code>, <code>payments</code>, and <code>families.settings</code> against PostgreSQL on mount, window focus, and 20-second active-tab polling.</li>
                        <li><strong>Relational Schema Connected to Mutual-Consent Workflows:</strong> The PostgreSQL schema (<code>db/schema.sql</code>) models dual-party state directly at the data layer (<code>approved_me</code> / <code>approved_mom</code> on <code>change_requests</code>, <code>pending_settings</code> JSONB on <code>families</code>, and <code>confirmed_by_receiver</code> on <code>payments</code>), ensuring neither parent can unilaterally alter agreed custody terms or financial records.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    CustodiApp es una plataforma digital de coparentalidad, planificación de custodia y gestión de pensión alimenticia diseñada para eliminar la ambigüedad, los malentendidos y el seguimiento manual entre progenitores separados o divorciados. Sustituye mensajes dispersos y hojas de cálculo por una fuente única de verdad auditable donde las reglas de custodia, los intercambios de días, las notas diarias y los pagos de manutención se validan mutuamente y se sincronizan entre los dispositivos de ambos progenitores.
                </p>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Calendario de Custodia Basado en Reglas:</strong> Distribución semanal automatizada, fines de semana alternos anclados a una fecha de referencia configurable, festivos nacionales españoles (con reglas opcionales de puente con el fin de semana), indicadores de días lectivos y periodos vacacionales anuales alternos (Verano, Semana Santa y Navidad).</li>
                        <li><strong>Gobernanza de Doble Aprobación:</strong> Las solicitudes de cambio de custodia (con seguimiento de compensación o intercambio directo de días) y las actualizaciones de reglas familiares requieren la aprobación explícita de ambos progenitores (roles <code>me</code> y <code>mom</code>) antes de aplicarse al calendario compartido.</li>
                        <li><strong>Libro de Manutención y Gastos:</strong> Seguimiento de pagos con concepto, importe, estado (Pagado / Pendiente), confirmación del receptor (<code>confirmed_by_receiver</code>), filtrado anual y exportación a CSV/JSON.</li>
                        <li><strong>Notas Diarias, Fotografías y Recordatorios de Eventos:</strong> Anotaciones por día y adjuntos fotográficos para recogidas, citas médicas y eventos familiares compartidos, respaldados por notificaciones por correo electrónico.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, Vite, JavaScript (ES Modules), CSS personalizado, cliente Fetch API (<code>src/lib/api.js</code>).</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Node.js Serverless Functions (<code>/api/auth.js</code>, <code>/api/family.js</code>, <code>/api/data.js</code>, <code>/api/send-email.js</code>), Neon Serverless PostgreSQL (<code>@neondatabase/serverless</code>), Nodemailer, Node crypto.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Base de Datos e Infraestructura</h5>
                            <p class="text-sm">PostgreSQL (Neon), Vercel Serverless Functions, persistencia en <code>localStorage</code> y modo offline (<code>VITE_OFFLINE_ONLY</code>), SMTP (<code>smtp.dondominio.com</code>).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Aislamiento Familiar End-to-End y Emparejamiento por Token:</strong> Cada consulta en <code>/api/data.js</code> y <code>/api/family.js</code> está acotada por la pertenencia <code>family_id</code> del usuario autenticado. Los progenitores vinculan sus cuentas mediante tokens de invitación UUID de un solo uso (<code>?invite=&lt;token&gt;</code>) que asignan automáticamente el rol del segundo progenitor (<code>me</code> / <code>mom</code>) al espacio familiar compartido.</li>
                        <li><strong>Autenticación y Criptografía Propia Sin Dependencias:</strong> La autenticación en <code>api/_lib/auth.js</code> implementa hashing de contraseñas con <code>scrypt</code> y salts por usuario, verificación en tiempo constante con <code>timingSafeEqual</code> y JWTs HMAC-SHA256 stateless, además de tokens <code>password_resets</code> con expiración de 1 hora enviados por SMTP.</li>
                        <li><strong>Sincronización en Doble Capa y Resiliencia Offline:</strong> <code>src/App.jsx</code> mantiene un estado local inmediato en <code>localStorage</code> (soportando operación 100 % offline con <code>VITE_OFFLINE_ONLY=true</code>) mientras reconcilia continuamente <code>custody_days</code>, <code>change_requests</code>, <code>payments</code> y <code>families.settings</code> contra PostgreSQL al montar, al enfocar la ventana y mediante polling cada 20 segundos en pestaña activa.</li>
                        <li><strong>Esquema Relacional Conectado a Flujos de Consentimiento Mutuo:</strong> El esquema PostgreSQL (<code>db/schema.sql</code>) modela el estado bipartito directamente en la capa de datos (<code>approved_me</code> / <code>approved_mom</code> en <code>change_requests</code>, <code>pending_settings</code> JSONB en <code>families</code> y <code>confirmed_by_receiver</code> en <code>payments</code>), garantizando que ninguno de los progenitores pueda alterar unilateralmente los términos de custodia ni los registros financieros.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 9,
        title: 'Pepa Fuentes · Tarot & Reiki',
        titleEs: 'Pepa Fuentes · Tarot y Reiki',
        description: 'Digital holistic services and booking platform for Tarot consultations (online and in-person), Reiki sessions, and workshops, featuring a geo-aware SSR engine that adapts pricing, currencies, timezones, and payment methods by visitor country.',
        descriptionEs: 'Pepa Fuentes · Tarot y Reiki es una plataforma web digital de servicios holísticos y reservas diseñada para consultas de Tarot (online y presenciales en Alhaurín de la Torre), sesiones presenciales de Reiki y gestión de talleres formativos. El proyecto combina una estética editorial e inmersiva con un motor SSR geolocalizado que adapta automáticamente tarifas, divisas, franjas horarias y métodos de pago según el país de procedencia del visitante.',
        technologies: ['Astro 5', 'Astro SSR', 'Tailwind CSS v4', 'TypeScript', 'Redsys', 'Node.js crypto', 'Vercel'],
        image: 'https://admin.albertosanz.dev/api/projects/0450cf0b-6c68-47b4-a25c-88105c70b4be/image',
        demoUrl: 'https://pepafuentes-tarot-reiki.vercel.app/',
        githubUrl: '#',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Pepa Fuentes · Tarot & Reiki is a digital holistic services and booking web platform designed for Tarot consultations (online and in-person in Alhaurín de la Torre), in-person Reiki sessions, and training workshop management. The project combines an immersive editorial aesthetic with a geo-aware SSR engine that automatically adapts pricing, currencies, time slots, and payment methods based on the visitor's country.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Geo-Located Pricing & Currencies:</strong> Server-side automatic country detection via the <code>x-vercel-ip-country</code> header (with a manual <code>?country=XX</code> selector for VPN or testing) that adapts pricing between Spain and international markets (Latin America and the US), calculates indicative local currency equivalents (ARS, MXN, COP, PEN, CLP, UYU, USD), and adjusts visible payment methods (Bizum, Card, PayPal, and Bank Transfer in Spain; Card and PayPal only outside Spain).</li>
                        <li><strong>Booking Engine & Automatic Timezone Conversion:</strong> Interactive booking widget with service and modality selection, 14-day calendar (excluding Sundays), automatic 15-minute buffers between sessions, configurable minimum lead time (4h online, 24h in-person), and real-time conversion of Europe/Madrid time slots to the browser's local timezone via <code>Intl.DateTimeFormat</code>.</li>
                        <li><strong>Interactive 3D Oracle & Editorial Experience:</strong> Interactive Tarot card reading with 3D animation, biographical storytelling, informational sections, and visual design backed by self-hosted typography and responsive watermarks.</li>
                        <li><strong>Services Catalog, Workshops & Legal Notices:</strong> Modular management of Tarot consultations (1h and 30 min), in-person Reiki sessions (75 min), 2027 monthly workshop cycle (The Journey of the 6 Arcana), FAQs, and contextual tax notices (such as the legal notice for card payments in Argentina).</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">Astro 5, Tailwind CSS v4, @tailwindcss/vite, TypeScript, HTML/CSS, Vanilla JavaScript, Intl.DateTimeFormat.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Astro SSR, @astrojs/vercel, @astrojs/node, Node.js crypto, Redsys (3DES-CBC + HMAC-SHA256), open.er-api.com.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & DevOps</h5>
                            <p class="text-sm">Vercel, Vite, Self-hosted woff2 fonts, AI-Ready well-known endpoints.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Geo-Aware SSR & Exchange Rate Resilience:</strong> Per-request server-side rendering to resolve country, pricing, and payment methods before first paint, backed by a 12-hour in-memory cache for EUR rates and automatic fallback to reference values if the external API is unreachable.</li>
                        <li><strong>Semantic Discovery & AI-Ready Standards:</strong> Structured exposure of the site and its catalog for agents and integrations via <code>llms.txt</code>, <code>/.well-known/ai-catalog.json</code>, <code>/.well-known/agent.json</code>, <code>/.well-known/api-catalog</code> (<code>application/linkset+json</code>), <code>/.well-known/mcp/server-card.json</code>, and HTTP Link headers configured in <code>vercel.json</code> and <code>Layout.astro</code>.</li>
                        <li><strong>Performance & Critical Load Optimization:</strong> Automatic stylesheet inlining (<code>inlineStylesheets: 'always'</code>), preloading of self-hosted woff2 fonts (Cormorant Garamond and Plus Jakarta Sans), WebP images with adaptive srcset, and zero heavy client-side framework bundles.</li>
                        <li><strong>Decoupled Business Logic & Payment Gateway Readiness:</strong> Clean separation between catalog (<code>src/data/catalog.ts</code>), regional pricing rules (<code>src/lib/geoPricing.ts</code>), currency conversion (<code>src/lib/exchangeRates.ts</code>), and cryptographic parameter and signature generation for Redsys Virtual POS (<code>src/lib/redsys.ts</code>).</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Pepa Fuentes · Tarot y Reiki es una plataforma web digital de servicios holísticos y reservas diseñada para consultas de Tarot (online y presenciales en Alhaurín de la Torre), sesiones presenciales de Reiki y gestión de talleres formativos. El proyecto combina una estética editorial e inmersiva con un motor SSR geolocalizado que adapta automáticamente tarifas, divisas, franjas horarias y métodos de pago según el país de procedencia del visitante.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Tarificación y Divisas Geolocalizadas:</strong> Detección automática del país en servidor mediante la cabecera <code>x-vercel-ip-country</code> (con selector manual <code>?country=XX</code> para VPN o pruebas) que adapta las tarifas entre España y mercados internacionales (Latinoamérica y EE. UU.), calcula equivalentes orientativos en moneda local (ARS, MXN, COP, PEN, CLP, UYU, USD) y ajusta los métodos de pago visibles (Bizum, Tarjeta, PayPal y Transferencia en España; solo Tarjeta y PayPal fuera de España).</li>
                        <li><strong>Motor de Reservas & Conversión Horaria Automática:</strong> Widget interactivo de reservas con selección de servicio, modalidad, calendario de 14 días (excluyendo domingos), descansos automáticos de 15 minutos entre sesiones, antelación mínima configurable (4 h online, 24 h presencial) y conversión en tiempo real de las franjas de Europe/Madrid a la zona horaria local del navegador mediante <code>Intl.DateTimeFormat</code>.</li>
                        <li><strong>Oráculo Interactivo 3D & Experiencia Editorial:</strong> Tirada interactiva de cartas del Tarot con animación 3D, narrativa biográfica, secciones informativas y diseño visual apoyado en tipografías autoalojadas y marcas de agua responsivas.</li>
                        <li><strong>Catálogo de Servicios, Talleres & Avisos Legales:</strong> Gestión modular de consultas de Tarot (1 h y 30 min), sesiones de Reiki presencial (75 min), ciclo de talleres mensuales 2027 (El Viaje de los 6 Arcanos), preguntas frecuentes (FAQs) y avisos fiscales contextuales (como el aviso legal para pagos con tarjeta en Argentina).</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">Astro 5, Tailwind CSS v4, @tailwindcss/vite, TypeScript, HTML/CSS, Vanilla JavaScript, Intl.DateTimeFormat.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Astro SSR, @astrojs/vercel, @astrojs/node, Node.js crypto, Redsys (3DES-CBC + HMAC-SHA256), open.er-api.com.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & DevOps</h5>
                            <p class="text-sm">Vercel, Vite, tipografías woff2 autoalojadas, endpoints well-known AI-Ready.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>SSR Geo-Aware & Resiliencia de Tipos de Cambio:</strong> Renderizado en servidor por petición para resolver país, tarifa y métodos de pago antes del primer pintado, apoyado por una caché en memoria de 12 horas sobre tasas EUR y respaldo automático a valores de referencia si la API externa no responde.</li>
                        <li><strong>Descubrimiento Semántico & Estándares AI-Ready:</strong> Exposición estructurada del sitio y su catálogo para agentes e integraciones mediante <code>llms.txt</code>, <code>/.well-known/ai-catalog.json</code>, <code>/.well-known/agent.json</code>, <code>/.well-known/api-catalog</code> (<code>application/linkset+json</code>), <code>/.well-known/mcp/server-card.json</code> y cabeceras HTTP Link configuradas en <code>vercel.json</code> y <code>Layout.astro</code>.</li>
                        <li><strong>Rendimiento & Carga Crítica Optimizada:</strong> Inlineado automático de hojas de estilo (<code>inlineStylesheets: 'always'</code>), precarga (preload) de tipografías woff2 autoalojadas (Cormorant Garamond y Plus Jakarta Sans), imágenes WebP con srcset adaptativo y ausencia de bundles pesados de frameworks en cliente.</li>
                        <li><strong>Lógica de Negocio Desacoplada & Preparada para Pasarela Bancaria:</strong> Separación clara entre catálogo (<code>src/data/catalog.ts</code>), reglas de precios regionales (<code>src/lib/geoPricing.ts</code>), conversión de divisas (<code>src/lib/exchangeRates.ts</code>) y generación criptográfica de parámetros y firmas para TPV Virtual Redsys (<code>src/lib/redsys.ts</code>).</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 8,
        title: 'RUOK (R U OK?)',
        titleEs: 'RUOK (R U OK?)',
        description: 'Digital healthcare self-assessment and telemetry monitoring platform engineered for extreme isolated environments (ISS, Moon, Mars) and mission-critical terrestrial settings.',
        descriptionEs: 'Solución digital y asistencial de autoevaluación y monitorización de salud diseñada específicamente para entornos extremos y aislados (ISS, Luna, Marte) y entornos críticos terrestres.',
        technologies: ['React 19', 'TypeScript', 'FastAPI', 'Python 3.12+', 'SQLModel', 'SSE-Starlette', 'IndexedDB', 'Docker', 'Tailwind CSS'],
        image: '/projects/ruok.webp',
        demoUrl: 'https://ruok-nu.vercel.app/login',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/ruok',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    RUOK (R U OK?) is a digital healthcare self-assessment and monitoring solution designed specifically for extreme and isolated environments (space missions on the ISS, Moon, and Mars), extensible to mission-critical terrestrial environments (hospitals, geriatrics, and remote areas). The project fuses a haptic and immersive user interface adapted to microgravity and cognitive stress conditions with a local clinical engine for continuous evaluation and real-time triage.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Environment-Adaptive Self-Assessment:</strong> Dynamic daily clinical check-ins recalculating baseline thresholds and biomarkers according to gravity and operational environment (ISS, Moon, Mars, Earth).</li>
                        <li><strong>Flight Surgeon Control Center:</strong> Centralized real-time crew health monitoring powered by Server-Sent Events (SSE), aggregated telemetry, and rapid-response protocol orchestration.</li>
                        <li><strong>Emergency Protocols & Offline SOS:</strong> Immediate activation of life-support alerts and medical contingencies accessible without prior authentication under zero connectivity.</li>
                        <li><strong>Haptic & Accessible User Experience:</strong> High-contrast mobile-first interface optimized for touchscreens under intense vibrations, contextual multi-language support, and cognitive-error-tolerant UI.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Lucide Icons, Canvas-Confetti.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">FastAPI, Python 3.12+, SQLModel, SQLite (WAL mode), Pydantic v2, SSE-Starlette.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & DevOps</h5>
                            <p class="text-sm">Docker & Docker Compose, Uvicorn, Vercel (Showcase & Demo mode), GitHub Actions (multi-job CI with OpenAPI/TS contract validation), Ruff, Pytest.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Local-First & Zero-Data-Loss:</strong> 100% autonomous operation without cloud or CDN dependencies, client storage in IndexedDB with synchronized outbox and idempotent UUIDs.</li>
                        <li><strong>Contract-First Architecture:</strong> End-to-end typed API governed by OpenAPI specification automatically synchronized to TypeScript schemas and synthetic mocks (types.gen.ts).</li>
                        <li><strong>Deterministic Temporal Simulator:</strong> Injectable clock engine for deep-space latency testing (Earth-Mars transmission delays) and synthetic medical test suites.</li>
                        <li><strong>Decoupled Configuration Engine:</strong> Modular clinical protocols, thresholds, and environmental vocabularies managed via JSON schemas without engine recompilation.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    RUOK (R U OK?) es una solución digital y asistencial de autoevaluación y monitorización de salud diseñada específicamente para entornos extremos y aislados (misiones espaciales en ISS, Luna y Marte), extensible a entornos críticos terrestres (hospitales, geriatría y zonas remotas). El proyecto fusiona una interfaz de usuario háptica e inmersiva adaptada a condiciones de microgravedad y estrés cognitivo con un motor clínico local de evaluación continua y triaje en tiempo real.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Autoevaluación Adaptativa por Entorno:</strong> Check-ins clínicos diarios dinámicos que recalculan umbrales basales y biomarcadores según la gravedad y el entorno operativo (ISS, Luna, Marte, Tierra).</li>
                        <li><strong>Centro de Control & Panel Médico (Flight Surgeon):</strong> Monitorización centralizada en tiempo real del estado de la tripulación mediante Server-Sent Events (SSE), telemetría agregada y gestión de protocolos de respuesta rápida.</li>
                        <li><strong>Protocolos de Emergencia & SOS Offline:</strong> Activación inmediata de alertas de soporte vital y contingencias médicas accesible sin autenticación previa y operativa bajo desconexión total.</li>
                        <li><strong>Experiencia de Usuario Háptica & Accesible:</strong> Interfaz mobile-first de alto contraste optimizada para pantallas táctiles bajo vibraciones, soporte multilenguaje contextual y diseño con tolerancia a errores cognitivos.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS (Utility-first), React Router, TanStack Query, Lucide Icons, Canvas-Confetti.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">FastAPI, Python 3.12+, SQLModel, SQLite (WAL mode), Pydantic v2, SSE-Starlette.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & DevOps</h5>
                            <p class="text-sm">Docker & Docker Compose, Uvicorn, Vercel (Showcase & Demo mode), GitHub Actions (CI multi-job con validación de contrato OpenAPI/TS), Ruff, Pytest.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Filosofía Local-First & Zero-Data-Loss:</strong> Operación 100 % autónoma sin dependencia de nube ni CDNs, almacenamiento cliente en IndexedDB con outbox sincronizado y peticiones idempotentes vía UUIDs cliente.</li>
                        <li><strong>Diseño Contract-First:</strong> API tipada de extremo a extremo gobernada por OpenAPI y sincronizada automáticamente hacia esquemas TypeScript y mocks sintéticos (types.gen.ts).</li>
                        <li><strong>Simulador Temporal & Aislamiento Determinista:</strong> Reloj inyectable para pruebas de latencia en espacio profundo (demoras Tierra-Marte) y suite de datos de prueba médicos totalmente sintéticos.</li>
                        <li><strong>Configuración desacoplada del código:</strong> Protocolos clínicos, umbrales y vocabulario ambiental gestionados de forma modular en esquemas JSON sin recompilación del motor.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 1,
        title: 'Arunachala Yoga Center',
        titleEs: 'Centro de Yoga Arunachala',
        description: 'Comprehensive management platform and user experience for a wellness center, powered by AI.',
        descriptionEs: 'Plataforma integral de gestión y experiencia de usuario para centro de bienestar, potenciada por IA.',
        technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'OpenAI', 'RAG'],
        image: '/projects/arunachala.webp',
        demoUrl: 'https://www.yogayterapiasarunachala.es/',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/arunachala_web',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Arunachala Web is a complete digital solution designed to modernize the operations of a yoga studio and therapy center. The project merges a high-performance immersive public interface with a robust and secure administration panel (CMS).
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>AI RAG Chatbot:</strong> Intelligent assistant (OpenAI + Qdrant + n8n) that uses Retrieval-Augmented Generation to answer specific questions about schedules, prices, and philosophy.</li>
                        <li><strong>CMS & Admin Dashboard:</strong> Secure private control panel (JWT) to manage classes, therapies, blog, and users.</li>
                        <li><strong>Dynamic Gallery:</strong> specific image management with automatic optimization.</li>
                        <li><strong>Premium Visual Experience:</strong> Modern responsive design with fluid animations (Framer Motion).</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Tailwind CSS, Framer Motion.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend</h5>
                            <p class="text-sm">FastAPI (Python), PostgreSQL, SQLAlchemy, JWT.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & AI</h5>
                            <p class="text-sm">n8n, OpenAI API, Qdrant, Docker, Vercel/Render.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <p class="text-sm">
                        Implementation of a complex RAG architecture where business documents are vectorized to allow AI to give accurate answers.
                        Use of Code Splitting and Lazy Loading for maximum performance.
                        Clean software architecture separating services, routers, models, and UI components.
                    </p>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Arunachala Web es una solución digital completa diseñada para modernizar las operaciones de un estudio de yoga y centro de terapias. El proyecto fusiona una interfaz pública inmersiva de alto rendimiento con un panel de administración (CMS) robusto y seguro.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Chatbot RAG con IA:</strong> Asistente inteligente integrado (OpenAI + Qdrant + n8n) que utiliza Retrieval-Augmented Generation para responder preguntas específicas sobre horarios, precios y filosofía.</li>
                        <li><strong>CMS & Dashboard Administrativo:</strong> Panel de control privado protegido (JWT) para gestionar clases, terapias, blog y usuarios.</li>
                        <li><strong>Galería Dinámica:</strong> Gestión de imágenes con categorización y optimización automática.</li>
                        <li><strong>Experiencia Visual Premium:</strong> Diseño responsive moderno con animaciones fluidas (Framer Motion) y modo oscuro/claro.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Tailwind CSS (Utility-first), Framer Motion.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">FastAPI (Python), PostgreSQL (Neon), SQLAlchemy, JWT, Pydantic.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & DevOps</h5>
                            <p class="text-sm">n8n (Workflows), OpenAI API, Qdrant (Vector DB), Docker, Vercel/Render.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <p class="text-sm">
                        Arquitectura RAG para respuestas precisas basadas en hechos reales. Optimización de rendimiento con Code Splitting y Lazy Loading. Diseño modular separando servicios, routers y UI.
                    </p>
                </div>
            </div>
        `,
    },
    {
        id: 3,
        title: 'Web Semantic Constellation',
        titleEs: 'Web Semantic Constellation',
        description: 'Advanced semantic search tool that transforms any website into an interactive real-time knowledge base using RAG.',
        descriptionEs: 'Avanzada herramienta de búsqueda semántica que permite transformar cualquier sitio web en una base de conocimientos interactiva en tiempo real utilizando RAG.',
        technologies: ['FastAPI', 'React', 'LangChain', 'Pinecone', 'FAISS', 'Groq', 'Llama 3'],
        image: '/projects/web-rag.webp',
        demoUrl: 'https://web-rag-git-main-albertosanzdevs-projects.vercel.app/',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/web-rag',
        category: 'Backend',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Web Semantic Constellation is an advanced semantic search tool that allows transforming any website into an interactive real-time knowledge base. Using RAG (Retrieval-Augmented Generation) architecture, the system "understands" the content of a URL and allows chatting with it with surgical precision.
                </p>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Dynamic Web-to-RAG Pipeline:</strong> Intelligent crawler capable of navigating, extracting, and segmenting content from any URL on demand for immediate vectorization.</li>
                        <li><strong>Knowledge Nebula (Vector Visualization):</strong> Experimental interface that projects the latent space of the data onto an interactive 2D map (PCA), allowing the user to physically visualize how the AI organizes and retrieves information.</li>
                        <li><strong>High-Performance AI (Multi-Provider):</strong> Seamless integration with state-of-the-art models from Groq (Llama 3), OpenAI, Gemini, and Anthropic.</li>
                        <li><strong>Hybrid Persistence Engine:</strong> Intelligent storage system using Pinecone (Cloud) for global persistence or FAISS (Local) for lightweight deployments.</li>
                        <li><strong>Instant Response Streaming:</strong> SSE (Server-Sent Events) implementation for a fluid, zero-latency conversational chat experience.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend</h5>
                            <p class="text-sm">FastAPI (Python), LangChain, Beautiful Soup, NumPy.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & AI</h5>
                            <p class="text-sm">Pinecone Cloud, FAISS, FastEmbed, Groq (Llama 3), OpenAI, Gemini, Anthropic.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Memory-First Architecture:</strong> Designed for limited resource environments (512MB RAM) with Singleton patterns and aggressive GC.</li>
                        <li><strong>Client-Side Mathematics:</strong> Efficient eigenvalue projection calculated with NumPy ( eigenvalue decomposition) to reduce dimensions from 1536 to 2.</li>
                        <li><strong>Grounded AI:</strong> Advanced Prompt Engineering with strict context injection to eliminate hallucinations.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Web Semantic Constellation es una avanzada herramienta de búsqueda semántica que permite transformar cualquier sitio web en una base de conocimientos interactiva en tiempo real. Utilizando arquitectura RAG (Retrieval-Augmented Generation), el sistema "entiende" el contenido de una URL y permite chatear con ella con una precisión quirúrgica.
                </p>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Dynamic Web-to-RAG Pipeline:</strong> Crawler inteligente capaz de navegar, extraer y segmentar contenido de cualquier URL bajo demanda para su inmediata vectorización.</li>
                        <li><strong>Knowledge Nebula (Visualización Vectorial):</strong> Interfaz experimental que proyecta el espacio latente de los datos en un mapa 2D interactivo (PCA), permitiendo al usuario visualizar físicamente cómo la IA organiza y recupera la información.</li>
                        <li><strong>IA de Alto Rendimiento (Multi-Provider):</strong> Integración fluida con modelos de última generación de Groq (Llama 3), OpenAI, Gemini y Anthropic.</li>
                        <li><strong>Hybrid Persistence Engine:</strong> Sistema inteligente de almacenamiento que utiliza Pinecone (Cloud) para persistencia global o FAISS (Local) para despliegues ligeros.</li>
                        <li><strong>Streaming de Respuesta Instantánea:</strong> Implementación de SSE (Server-Sent Events) para una experiencia de chat conversacional fluida y sin latencia.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">FastAPI (Python), LangChain, Beautiful Soup, NumPy.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & IA</h5>
                            <p class="text-sm">Pinecone Cloud, FAISS, FastEmbed, Groq, OpenAI, Gemini, Anthropic, Render, Vercel.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Memory-First Architecture:</strong> Diseñado para entornos de recursos limitados (512MB RAM) con patrones Singleton y recolección de basura agresiva.</li>
                        <li><strong>Matemática en el Cliente:</strong> Proyección de autovalores propia calculada con NumPy para reducir dimensiones de 1536 a 2 de forma ultra-eficiente.</li>
                        <li><strong>Grounded AI (Inyección de Contexto):</strong> Prompt Engineering avanzado con inyección de contexto estricto para eliminar alucinaciones.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 2,
        title: 'Duke Burger Web',
        titleEs: 'Duke Burger Web',
        description: 'High-performance digital solution for the integral management and operational modernization of a premium burger joint.',
        descriptionEs: 'Solución digital de alto rendimiento diseñada para la gestión integral y modernización operativa de una hamburguesería premium.',
        technologies: ['Django', 'React', 'PostgreSQL', 'SSE', 'Llama-3.3', 'Groq', 'RAG'],
        image: '/projects/duke-burger.png',
        demoUrl: 'https://dukeburger-sj.com',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/duke_web',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Duke Burger Web is a high-performance digital solution designed for the integral management and operational modernization of a premium burger joint. The system articulates a fluid and visually stunning customer experience with a robust administrative ecosystem (POS/CMS).
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Duke Assist (RAG AI):</strong> Intelligent assistant based on Llama-3.3-70b (via Groq) using Retrieval-Augmented Generation to answer operational queries by extracting dynamic data from the database (inventory, orders, finances) and the procedures manual.</li>
                        <li><strong>Real-Time POS & Dashboard:</strong> Order management system with Server-Sent Events (SSE) technology, allowing instant synchronization between kitchen and management without page reloads.</li>
                        <li><strong>Intelligent Automatic Logistics:</strong> Shipping calculation through geolocation (Nominatim), GPS distance validation, and automatic rate rounding based on the coverage area in San Juan.</li>
                        <li><strong>"Sanitary Premium" Aesthetics:</strong> Immersive interface designed under the brand's identity (deep blacks and vibrant reds), with Bebas Neue typography and fluid animations for a high-end user experience.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Vanilla CSS (Custom Design System), Framer Motion, SSE.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Django 4.2+, Django REST Framework (DRF), PostgreSQL (Supabase), Gunicorn.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & AI</h5>
                            <p class="text-sm">Vercel, Coolify (Docker), GitHub Actions, Groq API (AI Inference), Supabase (Storage & DB).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>SSE Resilience:</strong> Implementation of reconnections with exponential backoff and 15s heartbeats to guarantee the stability of the order flow.</li>
                        <li><strong>Hybrid Knowledge Architecture:</strong> AI system that merges static documentation (manual_admin.md) with the transactional state of the database for 360° assistance.</li>
                        <li><strong>Deployment Optimization:</strong> Advanced configuration of Whitenoise and Django storages for efficient handling of static and media files in containers.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Duke Burger Web es una solución digital de alto rendimiento diseñada para la gestión integral y modernización operativa de una hamburguesería premium. El sistema articula una experiencia de cliente fluida y visualmente impactante con un ecosistema administrativo (TPV/CMS) robusto.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Duke Assist (RAG AI):</strong> Asistente inteligente basado en Llama-3.3-70b (vía Groq) que utiliza Retrieval-Augmented Generation para responder consultas operativas extrayendo datos dinámicos de la base de datos (inventario, pedidos, finanzas).</li>
                        <li><strong>TPV & Dashboard en Tiempo Real:</strong> Sistema de gestión de pedidos con tecnología Server-Sent Events (SSE), permitiendo una sincronización instantánea entre la cocina y la administración sin recargas.</li>
                        <li><strong>Logística Automática Inteligente:</strong> Cálculo de envíos mediante geolocalización (Nominatim), validación de distancias GPS y redondeo automático de tarifas basado en la zona de cobertura en San Juan.</li>
                        <li><strong>Estética "Sanitary Premium":</strong> Interfaz inmersiva diseñada bajo la identidad de la marca (negros profundos y rojos vibrantes), con tipografía Bebas Neue y animaciones fluidas.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 18, TypeScript, Vite, Vanilla CSS (Custom Design System), Framer Motion, SSE para streaming de datos.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Django 4.2+, Django REST Framework (DRF), PostgreSQL (Supabase), Gunicorn, Whitenoise.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & IA</h5>
                            <p class="text-sm">Vercel (Frontend), Coolify (Backend en Docker), GitHub Actions, Groq API (Inferencia AI), Supabase (Storage & DB).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Resiliencia SSE:</strong> Implementación de reconexiones con backoff exponencial y heartbeats de 15s para garantizar la estabilidad del flujo de pedidos.</li>
                        <li><strong>Arquitectura Híbrida de Conocimiento:</strong> Sistema de IA que fusiona documentación estática con el estado transaccional de la base de datos para una asistencia 360°.</li>
                        <li><strong>Optimización de Despliegue:</strong> Configuración avanzada de Whitenoise y storages de Django para el manejo eficiente de archivos estáticos y multimedia.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 4,
        title: 'CECSA Pest Control Web',
        titleEs: 'CECSA Control de Plagas Web',
        description: 'Technical digital platform for the specialized management and control of pests in Barcelona and Catalonia.',
        descriptionEs: 'Plataforma digital técnica diseñada para la gestión especializada y el control de plagas en el área de Barcelona y Catalunya.',
        technologies: ['React 19', 'Django', 'PostgreSQL', 'RTK Query', 'i18next', 'Framer Motion'],
        image: '/projects/ceca-pest-control.webp',
        demoUrl: 'https://cucarachas-web.vercel.app/',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/cucarachas_web',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    CECSA Control de Plagas is a technical digital platform designed for specialized management and control of cockroaches in Barcelona and Catalonia. The system merges a user interface oriented towards health trust with a robust administrative panel that centralizes lead capture and technical protocols.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Species Auditor & Sync:</strong> Dynamic synchronization system linking the technical species catalog in the frontend with the Django core, allowing real-time updates of treatment protocols and taxonomic details.</li>
                        <li><strong>Sanitary Admin Dashboard:</strong> Advanced control panel developed with RTK Query for real-time lead monitoring, route efficiency metrics, and centralized management of the technical fleet.</li>
                        <li><strong>Regional i18n Engine:</strong> Deep implementation of internationalization with react-i18next, prioritizing Catalan as the vehicular language and offering full adaptability to Spanish and English for the Catalonia region.</li>
                        <li><strong>"Sanitary Premium Clean" Aesthetics:</strong> Immersive interface designed under a technical brand identity (Corporate Blues #0080bb and Action Greens #34d399), with Inter typography and themed loading animations ("Starting Protocol").</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Redux Toolkit (RTK Query), Framer Motion, Tailwind CSS, Lucide Icons.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Django 4.2+, Django REST Framework (DRF), PostgreSQL (Supabase), InsForge SDK.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & SEO</h5>
                            <p class="text-sm">Vercel, GitHub Actions, WebP optimization, strict HTML5 semantics, and local search intent architecture (Barcelona/Catalonia).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Performance & Core Web Vitals:</strong> Implementation of Lazy Loading and custom Skeleton Screens to guarantee optimal LCP and a smooth mobile experience.</li>
                        <li><strong>Protocol-Driven UX:</strong> Information architecture based on technical trust, using high-resolution informative modals and an "Ethical and Conscious" navigation flow.</li>
                        <li><strong>Security and Accessibility:</strong> Integration of protected authentication in the dashboard and accessibility optimization following health standards for visual clarity.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    CECSA Control de Plagas (anteriormente Urban Plagas) es una plataforma digital técnica de alta autoridad diseñada para la gestión especializada y el control de cucarachas en el área de Barcelona y Catalunya. El sistema fusiona una interfaz de usuario orientada a la confianza sanitaria con un panel administrativo robusto que centraliza la captación de leads y protocolos técnicos.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Species Auditor & Sync:</strong> Sistema de sincronización dinámica que vincula el catálogo de especies técnicas en el frontend con el núcleo Django, permitiendo actualizaciones en tiempo real de protocolos de tratamiento y detalles taxonómicos.</li>
                        <li><strong>Admin Dashboard Sanitario:</strong> Panel de control avanzado desarrollado con RTK Query para la monitorización de leads en tiempo real, métricas de eficiencia en ruta y gestión centralizada de la flota técnica.</li>
                        <li><strong>Motor i18n Regional:</strong> Implementación profunda de internacionalización con react-i18next, priorizando el Català como lengua vehicular y ofreciendo adaptabilidad completa a Castellano e Inglés para la región de Catalunya.</li>
                        <li><strong>Estética "Sanitary Premium Clean":</strong> Interfaz inmersiva diseñada bajo una identidad de marca técnica (Azules corporativos #0080bb y Verdes de acción #34d399), con tipografía Inter y animaciones de carga tematizadas ("Iniciant Protocol").</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Redux Toolkit (RTK Query), Framer Motion, Tailwind CSS, Lucide Icons.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Django 4.2+, Django REST Framework (DRF), PostgreSQL (vía Supabase), InsForge SDK.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & SEO</h5>
                            <p class="text-sm">Vercel (Frontend), GitHub Actions, optimización de imágenes en formato WebP, semántica HTML5 estricta y arquitectura orientada a la intención de búsqueda local (Barcelona/Catalunya).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Performance & Core Web Vitals:</strong> Implementación de Lazy Loading y Skeleton Screens personalizados para garantizar un LCP (Largest Contentful Paint) óptimo y una experiencia fluida en dispositivos móviles.</li>
                        <li><strong>Protocol-Driven UX:</strong> Arquitectura de información basada en la confianza técnica, utilizando modales informativos de alta resolución y un flujo de navegación "Ético y Consciente" que elimina la fricción en la conversión.</li>
                        <li><strong>Seguridad y Accesibilidad:</strong> Integración de autenticación protegida en el dashboard y optimización de accesibilidad siguiendo los estándares sanitarios de claridad visual y jerarquía de información.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 5,
        title: 'Me Lo Merezco',
        titleEs: 'Me Lo Merezco',
        description: 'Premium fashion e-commerce platform for the modern woman, featuring hybrid semantic search and a state-of-the-art serverless architecture.',
        descriptionEs: 'Plataforma de e-commerce de moda premium para la mujer moderna, con búsqueda semántica híbrida y arquitectura serverless de vanguardia.',
        technologies: ['React 19', 'TypeScript', 'Supabase', 'TanStack Query', 'Zustand', 'Xenova', 'Groq'],
        image: '/projects/me-lo-merezco.webp',
        demoUrl: 'https://www.modasmelomerezco.es/',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/me-lo-merezco',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Me Lo Merezco is a premium fashion e-commerce platform designed for the "real woman." It combines a sophisticated visual experience with cutting-edge engineering to provide seamless shopping and intelligent product discovery.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Hybrid Semantic Search:</strong> Advanced search system that uses client-side embeddings (Xenova Transformers) for query vectorization and Supabase RPC for efficient cosine similarity retrieval.</li>
                        <li><strong>State-of-the-Art State Management:</strong> Decoupled state architecture using Zustand for persistent cart management and TanStack Query for asynchronous server state synchronization, eliminating perceived latencies.</li>
                        <li><strong>Transactional Reliability:</strong> Secure integration with Redsys payment gateway, utilizing SHA-256 signatures and orchestrated webhooks to ensure order integrity and payment status accuracy.</li>
                        <li><strong>UX Performance:</strong> Optimized font loading strategies and edge rendering to guarantee ultra-fast response times and a premium user experience.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS (Custom Design System), Framer Motion, TanStack Query, Zustand, Lucide React.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Serverless & DB)</h5>
                            <p class="text-sm">Vercel Serverless Functions (Node.js), Supabase (PostgreSQL with vector extensions), Supabase Auth & Storage.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">AI & Infrastructure</h5>
                            <p class="text-sm">Groq Cloud (Llama 3.1 Inference), Xenova Transformers (Client-side embeddings), Vercel Hosting, GitHub Actions (CI/CD).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Semantic Vectorization:</strong> Implementation of a hybrid system where product search is performed through mathematical similarity rather than simple keywords.</li>
                        <li><strong>Zero-Latency UI:</strong> Optimized rendering and state management that makes the interface feel instantaneous during navigation and checkout.</li>
                        <li><strong>High-Security Payments:</strong> Robust orchestration for financial transactions with strict signature validation and automated recovery.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Me Lo Merezco es una plataforma de e-commerce de moda premium diseñada para la "mujer real". Combina una experiencia visual sofisticada con ingeniería de vanguardia para ofrecer una compra fluida y un descubrimiento inteligente de productos.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Búsqueda Semántica Híbrida:</strong> Sistema de búsqueda avanzado que utiliza embeddings en el cliente (Xenova Transformers) para la vectorización de consultas y Supabase RPC para la recuperación eficiente por similitud de coseno.</li>
                        <li><strong>Gestión de Estado de Vanguardia:</strong> Arquitectura de estado desacoplada usando Zustand para la persistencia del carrito y TanStack Query para la sincronización asíncrona de datos, eliminando latencias percibidas.</li>
                        <li><strong>Fiabilidad Transaccional:</strong> Integración segura con la pasarela Redsys, utilizando firmas SHA-256 y orquestación de webhooks para asegurar la integridad de los pedidos y estados de pago.</li>
                        <li><strong>Rendimiento UX:</strong> Estrategias de carga de fuentes optimizadas y renderizado en el edge para garantizar tiempos de respuesta ultra-rápidos y una experiencia premium.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS (Diseño Personalizado), Framer Motion, TanStack Query, Zustand, Lucide React.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Serverless & DB)</h5>
                            <p class="text-sm">Vercel Serverless Functions (Node.js), Supabase (PostgreSQL con extensiones de vectores), Supabase Auth & Storage.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">IA & Infraestructura</h5>
                            <p class="text-sm">Groq Cloud (Inferencia Llama 3.1), Xenova Transformers (Embeddings en cliente), Vercel Hosting, GitHub Actions (CI/CD).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Vectorización Semántica:</strong> Implementación de un sistema híbrido donde la búsqueda de productos se realiza mediante similitud matemática en lugar de palabras clave simples.</li>
                        <li><strong>UI de Latencia Cero:</strong> Optimización de renderizado y gestión de estado que hace que la interfaz se sienta instantánea durante la navegación y el pago.</li>
                        <li><strong>Pagos de Alta Seguridad:</strong> Orquestación robusta para transacciones financieras con validación estricta de firmas y recuperación automatizada.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 6,
        title: 'Superpelu Hair Studio',
        titleEs: 'Superpelu Hair Studio',
        description: 'Complete digital platform for a hair and beauty salon: bilingual public site plus internal scheduling, bookings, clients, and WhatsApp notifications in a single Node container.',
        descriptionEs: 'Plataforma digital completa para un salón de peluquería y estética: web pública bilingüe más agenda interna, reservas, clientes y notificaciones WhatsApp en un solo contenedor Node.',
        technologies: ['React 19', 'TypeScript', 'Hono', 'PostgreSQL', 'OpenWA', 'Docker', 'Tailwind CSS'],
        image: '/projects/superpelu.png',
        demoUrl: 'https://superpelubenalmadena.es',
        githubUrl: '#',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Superpelu is a complete digital platform for a hair and beauty salon. It unifies a high-performance bilingual public website (ES/EN) with an internal system for scheduling, bookings, clients, and notifications — all served from a single Node container.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Online booking (/reservar):</strong> Guided flow by specialty → treatment → professional → slots; multi-treatment in the same visit and unified coloring (90 min → two linked appointments with a pause).</li>
                        <li><strong>Dual agenda (/agenda):</strong> Admin view (column calendar, ~15 s polling) and professional view (own grid, blocks and appointments); BUK colors by service category.</li>
                        <li><strong>Schedules (/horarios):</strong> Weekly salon and per-professional hours plus special days (holidays, one-off openings/closures) with priority over the weekly schedule.</li>
                        <li><strong>Clients (/clientes):</strong> Phone-based profiles, filterable history and appointment detail; admin-only (ADMIN_SECRET).</li>
                        <li><strong>WhatsApp (OpenWA):</strong> Confirmation, 24 h reminder, reschedule and cancellation in the appointment language; /c and /m links so clients can cancel or manage without an app.</li>
                        <li><strong>Salon alerts:</strong> Admin email only for client-driven actions (booking, cancellation, change); nothing from the internal agenda.</li>
                        <li><strong>Public website:</strong> Landing with services, detail modal, i18n ES/EN and CTAs to booking / WhatsApp.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS, React Router.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Hono (Node), PostgreSQL (postgres), Nodemailer (SMTP), OpenWA (WhatsApp).</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & DevOps</h5>
                            <p class="text-sm">Docker (one Node process on :3001 serves web + API), Coolify, Europe/Madrid timezone.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Advanced occupancy logic:</strong> Split coloring, multi-treatment combos, and serial blocks.</li>
                        <li><strong>Non-destructive seed:</strong> Catalog/staff seeding that preserves production data.</li>
                        <li><strong>Modular architecture:</strong> Shared server/ + src/lib/ with @/ and @server/ aliases.</li>
                        <li><strong>Server-rendered client pages:</strong> /c and /m HTML pages aligned with the appointment locale.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    Superpelu es una plataforma digital completa para un salón de peluquería y estética. Une una web pública bilingüe (ES/EN) de alto rendimiento con un sistema interno de agenda, reservas, clientes y notificaciones, todo en un solo contenedor Node.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Reserva online (/reservar):</strong> Flujo guiado por especialidad → tratamiento → profesional → slots; multi-tratamiento en la misma visita y coloración unificada (90 min → dos citas enlazadas con pausa).</li>
                        <li><strong>Agenda dual (/agenda):</strong> Vista admin (calendario por columnas, polling ~15 s) y vista profesional (grilla propia, bloqueos y citas); colores BUK por categoría de servicio.</li>
                        <li><strong>Horarios (/horarios):</strong> Horario semanal del salón y de cada profesional + días especiales (festivos, aperturas/cierres puntuales) con prioridad sobre el semanal.</li>
                        <li><strong>Clientes (/clientes):</strong> Fichas por teléfono, historial filtrable y detalle de citas; solo admin (ADMIN_SECRET).</li>
                        <li><strong>WhatsApp (OpenWA):</strong> Confirmación, recordatorio 24 h, reprogramación y cancelación en el idioma de la cita; enlaces /c y /m para que el cliente cancele o gestione sin app.</li>
                        <li><strong>Avisos al salón:</strong> Email al administrador solo por acciones del cliente (reserva, cancelación, cambio); nada desde la agenda interna.</li>
                        <li><strong>Web pública:</strong> Landing con servicios, modal de detalle, i18n ES/EN y CTAs a reserva / WhatsApp.</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS, React Router.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Hono (Node), PostgreSQL (postgres), Nodemailer (SMTP), OpenWA (WhatsApp).</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & DevOps</h5>
                            <p class="text-sm">Docker (un proceso Node en :3001 sirve web + API), Coolify, zona horaria Europe/Madrid.</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Lógica de ocupación avanzada:</strong> Coloración partida, combos multi-tratamiento y bloqueos en serie.</li>
                        <li><strong>Seed no destructivo:</strong> Del catálogo/personal sin pisar datos de producción.</li>
                        <li><strong>Arquitectura modular:</strong> server/ + src/lib/ compartido con aliases @/ y @server/.</li>
                        <li><strong>Páginas cliente HTML en servidor:</strong> /c y /m alineadas con el locale de la cita.</li>
                    </ul>
                </div>
            </div>
        `,
    },
    {
        id: 7,
        title: 'GastroMenú Premium',
        titleEs: 'GastroMenú Premium',
        description: 'Immersive digital platform for an artisanal manufacturer of premium menus, stands and table mats for hospitality, with a secure CMS and high-performance public experience.',
        descriptionEs: 'Plataforma digital inmersiva para un fabricante artesanal de cartas, atriles y manteles premium para hostelería, con CMS seguro y experiencia pública de alto rendimiento.',
        technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Cloudflare Workers', 'Supabase'],
        image: '/projects/gastromenu-premium.jpg',
        demoUrl: 'https://gastrov4.vercel.app/',
        githubUrl: '#',
        category: 'Full Stack',
        details: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    GastroMenú Premium is a complete digital solution designed to strengthen the online presence of an artisanal manufacturer of premium menus, stands and table mats for hospitality. The project merges a high-performance immersive public interface with a robust and secure administration panel (CMS).
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Key Features</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Catalog & Product Dossiers:</strong> Editorial presentation of artisanal menus, menu stands, table mats and exclusives, aimed at restaurants, hotels and chains.</li>
                        <li><strong>CMS & Admin Dashboard:</strong> Private control panel protected with Supabase Auth to manage content, gallery, team and inbound inquiries.</li>
                        <li><strong>Dynamic Gallery:</strong> Image management with categorization, featured pieces and cloud storage.</li>
                        <li><strong>Premium Visual Experience:</strong> Modern responsive design with fluid animations, lightbox with zoom, ES/EN i18n and integrated contact (form + WhatsApp).</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS (Utility-first), React Router, React Helmet Async.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Cloudflare Workers, Supabase (Auth + PostgreSQL + Storage), Cloudflare D1, R2, Email Workers.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infrastructure & DevOps</h5>
                            <p class="text-sm">Wrangler, Cloudflare (Workers / D1 / R2 / Email), Supabase, Vite SEO Plugin (prerender, sitemap, JSON-LD).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Engineering Highlights</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Hybrid architecture:</strong> Content via Cloudflare Worker (D1/R2) with local fallback and CMS on Supabase.</li>
                        <li><strong>Production SEO:</strong> HTML per route, Open Graph and structured data.</li>
                        <li><strong>Modular design:</strong> Clear separation of services, workers, data and UI.</li>
                        <li><strong>Image optimization:</strong> WebP, lazy loading and respect for prefers-reduced-motion.</li>
                    </ul>
                </div>
            </div>
        `,
        detailsEs: `
            <div class="space-y-6">
                <p class="text-lg leading-relaxed">
                    GastroMenú Premium es una solución digital completa diseñada para potenciar la presencia online de un fabricante artesanal de cartas, atriles y manteles premium para hostelería. El proyecto fusiona una interfaz pública inmersiva de alto rendimiento con un panel de administración (CMS) robusto y seguro.
                </p>
                
                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Funcionalidades Clave</h4>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Catálogo & Dossiers de Producto:</strong> Presentación editorial de cartas artesanales, atriles portamenú, manteles y exclusividades, orientada a restaurantes, hoteles y cadenas.</li>
                        <li><strong>CMS & Dashboard Administrativo:</strong> Panel de control privado protegido (Supabase Auth) para gestionar contenido, galería, equipo y consultas recibidas.</li>
                        <li><strong>Galería Dinámica:</strong> Gestión de imágenes con categorización, piezas destacadas y almacenamiento en la nube.</li>
                        <li><strong>Experiencia Visual Premium:</strong> Diseño responsive moderno con animaciones fluidas, lightbox con zoom, i18n ES/EN y contacto integrado (formulario + WhatsApp).</li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-1">Frontend (Client-Side)</h5>
                            <p class="text-sm">React 19, TypeScript, Vite, Tailwind CSS (Utility-first), React Router, React Helmet Async.</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-1">Backend (Server-Side)</h5>
                            <p class="text-sm">Cloudflare Workers, Supabase (Auth + PostgreSQL + Storage), Cloudflare D1, R2, Email Workers.</p>
                        </div>
                        <div class="md:col-span-2">
                            <h5 class="font-semibold mb-1">Infraestructura & DevOps</h5>
                            <p class="text-sm">Wrangler, Cloudflare (Workers / D1 / R2 / Email), Supabase, Vite SEO Plugin (prerender, sitemap, JSON-LD).</p>
                        </div>
                    </div>
                </div>

                <div class="bg-surface-opt p-4 rounded-lg border border-border">
                    <h4 class="text-lg font-bold mb-2 text-accent">Aspectos Destacados de Ingeniería</h4>
                    <ul class="list-disc pl-5 space-y-2 text-sm">
                        <li><strong>Arquitectura híbrida:</strong> Contenido vía Cloudflare Worker (D1/R2) con fallback local y CMS en Supabase.</li>
                        <li><strong>SEO de producción:</strong> HTML por ruta, Open Graph y datos estructurados.</li>
                        <li><strong>Diseño modular:</strong> Separación de servicios, workers, datos y UI.</li>
                        <li><strong>Optimización de imágenes:</strong> WebP, lazy loading y respeto a prefers-reduced-motion.</li>
                    </ul>
                </div>
            </div>
        `,
    },
];
