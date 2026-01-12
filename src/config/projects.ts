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
}

export const projects: Project[] = [
    {
        id: 1,
        title: 'E-commerce Platform',
        titleEs: 'Plataforma E-commerce',
        description: 'Full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
        descriptionEs: 'Plataforma de comercio electrónico completa con carrito de compras, integración de pagos y panel de administración.',
        technologies: ['React', 'Django', 'PostgreSQL', 'Stripe', 'Docker'],
        image: '/projects/ecommerce.jpg',
        demoUrl: 'https://demo.example.com',
        githubUrl: 'https://github.com/albertosanzdev/ecommerce-platform',
    },
    {
        id: 2,
        title: 'AI Chatbot Assistant',
        titleEs: 'Asistente Chatbot con IA',
        description: 'Intelligent chatbot powered by AI for customer support automation with natural language processing.',
        descriptionEs: 'Chatbot inteligente impulsado por IA para automatización de soporte al cliente con procesamiento de lenguaje natural.',
        technologies: ['Python', 'Langchain', 'OpenAI API', 'FastAPI', 'MongoDB'],
        image: '/projects/chatbot.jpg',
        demoUrl: 'https://demo.example.com',
        githubUrl: 'https://github.com/albertosanzdev/ai-chatbot',
    },
    {
        id: 3,
        title: 'Task Automation Dashboard',
        titleEs: 'Panel de Automatización de Tareas',
        description: 'Comprehensive dashboard for managing and monitoring automated workflows and scheduled tasks.',
        descriptionEs: 'Panel completo para gestionar y monitorear flujos de trabajo automatizados y tareas programadas.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS'],
        image: '/projects/automation.jpg',
        demoUrl: 'https://demo.example.com',
        githubUrl: 'https://github.com/albertosanzdev/automation-dashboard',
    },
];
