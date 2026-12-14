import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { projects as fallbackProjects, type Project } from '../config/projects';
import { fetchLiveProjects } from '../utils/projects';
import Modal from './Modal';

const CATEGORIES: Project['category'][] = ['Full Stack', 'Frontend', 'Backend'];
const PAGE_SIZE = 8;

function projectsSignature(list: Project[]): string {
    return list
        .map((p) => `${p.id}:${p.title}:${p.category}:${p.descriptionEs}:${p.technologies.join(',')}`)
        .join('|');
}

interface ProjectsViewProps {
    lang: 'es' | 'en';
    initialProjects?: Project[];
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ lang, initialProjects }) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [previewImage, setPreviewImage] = useState<{ src: string; alt: string } | null>(null);
    const [projectList, setProjectList] = useState<Project[]>(
        initialProjects && initialProjects.length > 0 ? initialProjects : fallbackProjects
    );
    const [activeCategory, setActiveCategory] = useState<Project['category']>('Full Stack');
    const [currentPage, setCurrentPage] = useState<number>(1);

    const isEs = lang === 'es';
    const demoLabel = isEs ? 'Demo en Vivo' : 'Live Demo';
    const moreInfoLabel = isEs ? 'Más información' : 'More info';

    useEffect(() => {
        let isMounted = true;
        fetchLiveProjects(fallbackProjects).then((liveList) => {
            if (!isMounted) return;
            setProjectList((prev) =>
                projectsSignature(prev) === projectsSignature(liveList) ? prev : liveList
            );
        });

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        if (!previewImage) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setPreviewImage(null);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow || 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [previewImage]);

    const getProjectDetails = (project: Project) => {
        return isEs ? project.detailsEs : project.details;
    };

    const renderProjectCard = (project: Project) => {
        const hasDetails = Boolean(project.details || project.detailsEs);
        const projectTitle = isEs ? project.titleEs : project.title;

        return (
            <div
                key={project.id}
                className="group bg-surface rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1.5 flex flex-col"
            >
                {/* Project Image - Click to enlarge */}
                <button
                    type="button"
                    onClick={() => setPreviewImage({ src: project.image, alt: projectTitle })}
                    aria-label={isEs ? `Ampliar imagen de ${projectTitle}` : `Enlarge ${projectTitle} image`}
                    className="relative h-24 w-full bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden shrink-0 cursor-zoom-in block focus:outline-none"
                >
                    <img
                        src={project.image}
                        alt={projectTitle}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="p-1.5 rounded-full bg-background/80 text-text border border-border/80 shadow">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                        </span>
                    </div>
                </button>

                {/* Project Content */}
                <div className="p-3 flex flex-col flex-1">
                    <div className="mb-1.5">
                        {hasDetails ? (
                            <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="text-left w-full cursor-pointer focus:outline-none"
                            >
                                <h3 className="text-sm sm:text-base font-bold text-text mb-0.5 hover:text-primary group-hover:text-primary transition-colors line-clamp-1">
                                    {projectTitle}
                                </h3>
                            </button>
                        ) : (
                            <h3 className="text-sm sm:text-base font-bold text-text mb-0.5 transition-colors line-clamp-1">
                                {projectTitle}
                            </h3>
                        )}
                        <p className="text-text-secondary text-xs leading-snug line-clamp-2">
                            {isEs ? project.descriptionEs : project.description}
                        </p>

                        {hasDetails && (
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
    };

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

            {/* Lightbox for Enlarged Project Image */}
            {previewImage &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
                        onClick={() => setPreviewImage(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={previewImage.alt}
                    >
                        <button
                            type="button"
                            onClick={() => setPreviewImage(null)}
                            aria-label={isEs ? 'Cerrar imagen' : 'Close image'}
                            className="absolute top-4 right-4 p-2 rounded-full bg-surface/90 text-text hover:text-primary border border-border transition-colors cursor-pointer"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <img
                            src={previewImage.src}
                            alt={previewImage.alt}
                            onClick={(e) => e.stopPropagation()}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-border"
                        />
                    </div>,
                    document.body
                )}
        </div>
    );
};

export default ProjectsView;
