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
        demoUrl: 'https://arunachala-con-panel2.vercel.app/',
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
        title: 'AI Chatbot Assistant',
        titleEs: 'Asistente Chatbot con IA',
        description: 'Intelligent chatbot powered by AI for customer support automation with natural language processing.',
        descriptionEs: 'Chatbot inteligente impulsado por IA para automatización de soporte al cliente con procesamiento de lenguaje natural.',
        technologies: ['Python', 'Langchain', 'OpenAI API', 'FastAPI', 'MongoDB'],
        image: '/projects/code_placeholder.webp',
        demoUrl: '#',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/ai-chatbot',
    },
    {
        id: 3,
        title: 'Task Automation Dashboard',
        titleEs: 'Panel de Automatización de Tareas',
        description: 'Comprehensive dashboard for managing and monitoring automated workflows and scheduled tasks.',
        descriptionEs: 'Panel completo para gestionar y monitorear flujos de trabajo automatizados y tareas programadas.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS'],
        image: '/projects/code_placeholder.webp',
        demoUrl: '#',
        githubUrl: 'https://github.com/AlbertoSanzAlonso/automation-dashboard',
    },
];
