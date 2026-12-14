import React, { useState, useEffect } from 'react';
import { projects as fallbackProjects, Project } from '../config/projects';
import Modal from './Modal';

type ApiFeature = {
    title: string;
    description: string;
};

type ApiProject = {
    id: string;
    title: string;
    slug: string;
    description: string;
    category: 'frontend' | 'backend' | 'fullstack';
    imageUrl: string | null;
    demoUrl: string | null;
    githubUrl: string | null;
    keyFeatures?: ApiFeature[];
    techStack?: string[];
    engineeringHighlights?: ApiFeature[];
    published: boolean;
    sortOrder: number;
};

const ADMIN_URL = 'https://admin.albertosanz.dev';

function buildDetailsHtml(p: ApiProject, isEs: boolean): string {
    const keyFeatures = p.keyFeatures || [];
    const engineeringHighlights = p.engineeringHighlights || [];
    const techStack = p.techStack || [];

    const kfTitle = isEs ? 'Funcionalidades Clave' : 'Key Features';
    const engTitle = isEs ? 'Aspectos Destacados de Ingeniería' : 'Engineering Highlights';

    return `
        <div class="space-y-6">
            <p class="text-lg leading-relaxed">${p.description}</p>
            ${
                keyFeatures.length > 0
                    ? `<div>
                        <h4 class="text-xl font-bold mb-2 text-primary">${kfTitle}</h4>
                        <ul class="list-disc pl-5 space-y-2">
                            ${keyFeatures
                                .map((f) => `<li><strong>${f.title}:</strong> ${f.description}</li>`)
                                .join('')}
                        </ul>
                    </div>`
                    : ''
            }
            ${
                techStack.length > 0
                    ? `<div>
                        <h4 class="text-xl font-bold mb-2 text-primary">Tech Stack</h4>
                        <div class="flex flex-wrap gap-2">
                            ${techStack
                                .map(
                                    (t) =>
                                        `<span class="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20">${t}</span>`
                                )
                                .join('')}
                        </div>
                    </div>`
                    : ''
            }
            ${
                engineeringHighlights.length > 0
                    ? `<div class="bg-surface-opt p-4 rounded-lg border border-border">
                        <h4 class="text-lg font-bold mb-2 text-accent">${engTitle}</h4>
                        <ul class="list-disc pl-5 space-y-2 text-sm">
                            ${engineeringHighlights
                                .map((h) => `<li><strong>${h.title}:</strong> ${h.description}</li>`)
                                .join('')}
                        </ul>
                    </div>`
                    : ''
            }
        </div>
    `;
}

const CATEGORY_MAP: Record<ApiProject['category'], Project['category']> = {
    frontend: 'Frontend',
    backend: 'Backend',
    fullstack: 'Full Stack',
};

const CATEGORIES: Project['category'][] = ['Full Stack', 'Frontend', 'Backend'];
const PAGE_SIZE = 8;

function mapApiProject(p: ApiProject, existingFallback?: Project): Project {
    const rawImage = p.imageUrl || '/projects/code_placeholder.webp';
    const image = rawImage.startsWith('/api/') ? `${ADMIN_URL}${rawImage}` : rawImage;
    const category = CATEGORY_MAP[p.category] || 'Full Stack';

    return {
        id: existingFallback ? existingFallback.id : p.id,
        title: existingFallback?.title || p.title,
        titleEs: existingFallback?.titleEs || p.title,
        description: existingFallback?.description || p.description,
        descriptionEs: p.description,
        technologies: p.techStack && p.techStack.length > 0 ? p.techStack : existingFallback?.technologies || [],
        image,
        demoUrl: p.demoUrl || existingFallback?.demoUrl || '#',
        githubUrl: p.githubUrl || existingFallback?.githubUrl || '#',
        category,
        details: existingFallback?.details || buildDetailsHtml(p, false),
        detailsEs: existingFallback?.detailsEs || buildDetailsHtml(p, true),
    };
}

interface ProjectsViewProps {
    lang: 'es' | 'en';
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ lang }) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [projectList, setProjectList] = useState<Project[]>(fallbackProjects);
    const [activeCategory, setActiveCategory] = useState<Project['category']>('Full Stack');
    const [currentPage, setCurrentPage] = useState<number>(1);

    const isEs = lang === 'es';
    const demoLabel = isEs ? 'Demo en Vivo' : 'Live Demo';
    const moreInfoLabel = isEs ? 'Más información' : 'More info';

    useEffect(() => {
        let isMounted = true;
        fetch(`${ADMIN_URL}/api/projects?published=1`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((apiItems: ApiProject[]) => {
                if (!isMounted || !Array.isArray(apiItems) || apiItems.length === 0) return;
                const matchedFallbacks = new Set<Project>();
                const mapped = apiItems.map((apiItem) => {
                    const fallback = fallbackProjects.find(
                        (fb) =>
                            fb.title.toLowerCase() === apiItem.title.toLowerCase() ||
                            fb.titleEs.toLowerCase() === apiItem.title.toLowerCase() ||
                            (apiItem.slug && fb.demoUrl?.includes(apiItem.slug))
                    );
                    if (fallback) matchedFallbacks.add(fallback);
                    return mapApiProject(apiItem, fallback);
                });

                const localOnlyProjects = fallbackProjects.filter((fb) => !matchedFallbacks.has(fb));

                // Always apply live data while preserving local-only projects not yet in admin
                setProjectList([...localOnlyProjects, ...mapped]);
            })
            .catch((err) => {
                console.warn('Could not load live projects from admin, using fallback:', err);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const getProjectDetails = (project: Project) => {
        return isEs ? project.detailsEs : project.details;
    };

    const renderProjectCard = (project: Project) => (
        <div
            key={project.id}
            className="group bg-surface rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1.5 flex flex-col"
        >
            {/* Project Image */}
            <div className="relative h-24 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden shrink-0">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Project Content */}
            <div className="p-3 flex flex-col flex-1">
                <div className="mb-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-text mb-0.5 group-hover:text-primary transition-colors line-clamp-1">
                        {isEs ? project.titleEs : project.title}
                    </h3>
                    <p className="text-text-secondary text-xs leading-snug line-clamp-2">
                        {isEs ? project.descriptionEs : project.description}
                    </p>

                    {(project.details || project.detailsEs) && (
                        <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-primary text-[11px] font-medium mt-1 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                            + {moreInfoLabel}
                        </button>
                    )}
                </div>

                {/* Technologies */}
                <div className="flex items-center gap-1 mb-2 mt-auto overflow-hidden">
                    {project.technologies.slice(0, 2).map((tech) => (
                        <span
                            key={tech}
                            className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded border border-primary/20 whitespace-nowrap truncate"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.technologies.length > 2 && (
                        <span className="px-1.5 py-0.5 bg-surface text-text-secondary text-[10px] rounded border border-border whitespace-nowrap shrink-0">
                            +{project.technologies.length - 2}
                        </span>
                    )}
                </div>

                {/* Links */}
                <div className="flex gap-2">
                    <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1 bg-primary text-white rounded-md text-xs font-medium hover:bg-primary/90 transition-colors"
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        {demoLabel}
                    </a>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center px-2.5 py-1 border border-border hover:border-primary text-text hover:text-primary rounded-md transition-colors"
                        aria-label="GitHub"
                    >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );

    const filteredProjects = projectList.filter((p) => p.category === activeCategory);
    const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedProjects = filteredProjects.slice(
        (safePage - 1) * PAGE_SIZE,
        safePage * PAGE_SIZE
    );

    const handleCategoryChange = (cat: Project['category']) => {
        setActiveCategory(cat);
        setCurrentPage(1);
    };

    return (
        <div>
            {/* Category Toggle */}
            <div className="flex justify-center mb-3.5">
                <div
                    role="tablist"
                    aria-label={isEs ? 'Categorías de proyectos' : 'Project categories'}
                    className="inline-flex items-center p-1 rounded-lg bg-surface border border-border gap-1"
                >
                    {CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat;
                        const count = projectList.filter((p) => p.category === cat).length;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => handleCategoryChange(cat)}
                                className={`px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                                    isActive
                                        ? 'bg-primary text-white shadow-sm'
                                        : 'text-text-secondary hover:text-text hover:bg-background/50'
                                }`}
                            >
                                <span>{cat}</span>
                                <span
                                    className={`text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                                        isActive
                                            ? 'bg-white/20 text-white'
                                            : 'bg-border/60 text-text-secondary'
                                    }`}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Filtered & Paginated Projects Grid */}
            {paginatedProjects.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                        {paginatedProjects.map(renderProjectCard)}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-4">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={safePage === 1}
                                className="px-3 py-1 rounded-md text-xs font-medium bg-surface border border-border text-text hover:border-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                                {isEs ? 'Anterior' : 'Previous'}
                            </button>

                            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() => setCurrentPage(page)}
                                    aria-current={safePage === page ? 'page' : undefined}
                                    className={`w-7 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                        safePage === page
                                            ? 'bg-primary text-white'
                                            : 'bg-surface border border-border text-text-secondary hover:text-text hover:border-primary'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={safePage === totalPages}
                                className="px-3 py-1 rounded-md text-xs font-medium bg-surface border border-border text-text hover:border-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                                {isEs ? 'Siguiente' : 'Next'}
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <div className="text-center py-12 bg-surface/50 rounded-lg border border-border">
                    <p className="text-text-secondary text-sm">
                        {isEs
                            ? `No hay proyectos publicados en ${activeCategory} todavía.`
                            : `No ${activeCategory} projects published yet.`}
                    </p>
                </div>
            )}

            {/* Modal for Details */}
            {selectedProject && (
                <Modal
                    isOpen={!!selectedProject}
                    onClose={() => setSelectedProject(null)}
                    title={isEs ? selectedProject.titleEs : selectedProject.title}
                >
                    <div
                        className="prose prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: getProjectDetails(selectedProject) || '' }}
                    />
                </Modal>
            )}
        </div>
    );
};

export default ProjectsView;
