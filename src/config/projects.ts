// Project data - easily editable
export interface Project {
    id: number;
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
}

export const projects: Project[] = [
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
        id: 2,
        title: 'Duke Burger Web',
        titleEs: 'Duke Burger Web',
        description: 'High-performance digital solution for the integral management and operational modernization of a premium burger joint.',
        descriptionEs: 'Solución digital de alto rendimiento diseñada para la gestión integral y modernización operativa de una hamburguesería premium.',
        technologies: ['Django', 'React', 'PostgreSQL', 'SSE', 'Llama-3.3', 'Groq', 'RAG'],
        image: '/projects/Duke-Burger-Las-Mejores-Hamburguesas-de-San-Juan-04-08-2026_06_00_PM.png',
        demoUrl: 'https://dukeburger-sj.com',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/duke-burger-web',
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
        id: 3,
        title: 'Web Semantic Constellation',
        titleEs: 'Web Semantic Constellation',
        description: 'Advanced semantic search tool that transforms any website into an interactive real-time knowledge base using RAG.',
        descriptionEs: 'Avanzada herramienta de búsqueda semántica que permite transformar cualquier sitio web en una base de conocimientos interactiva en tiempo real utilizando RAG.',
        technologies: ['FastAPI', 'React', 'LangChain', 'Pinecone', 'FAISS', 'Groq', 'Llama 3'],
        image: '/projects/web-rag.png',
        demoUrl: 'https://web-rag-git-main-albertosanzdevs-projects.vercel.app/',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/web-rag',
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
];
