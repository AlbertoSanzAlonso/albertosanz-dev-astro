import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { projects, Project } from '../config/projects';
import Modal from '../components/Modal';

const Projects: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const getProjectDetails = (project: Project) => {
        return i18n.language === 'es' ? project.detailsEs : project.details;
    };

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <h1 className="text-4xl sm:text-5xl font-bold text-text mb-4">
                        {t('projects.title')}
                    </h1>
                    <p className="text-lg text-text-secondary">
                        {t('projects.subtitle')}
                    </p>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-6" />
                </div>

                {/* Backend Section */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-text mb-8 flex items-center gap-4">
                        <span className="w-8 h-1 bg-primary rounded" />
                        Backend
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.filter(p => p.category === 'Backend').map((project, index) => (
                            <div
                                key={project.id}
                                className="group bg-surface rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 animate-fade-in flex flex-col"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Project Image */}
                                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden shrink-0">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Project Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
                                            {i18n.language === 'es' ? project.titleEs : project.title}
                                        </h3>
                                        <p className="text-text-secondary text-sm line-clamp-3">
                                            {i18n.language === 'es' ? project.descriptionEs : project.description}
                                        </p>

                                        {/* Read More Link if details exist */}
                                        {(project.details || project.detailsEs) && (
                                            <button
                                                onClick={() => setSelectedProject(project)}
                                                className="text-primary text-sm font-medium mt-2 hover:underline flex items-center gap-1"
                                            >
                                                + {i18n.language === 'es' ? 'Más información' : 'More info'}
                                            </button>
                                        )}
                                    </div>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                        {project.technologies.slice(0, 3).map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.technologies.length > 3 && (
                                            <span className="px-2 py-1 bg-surface text-text-secondary text-xs rounded border border-border">
                                                +{project.technologies.length - 3}
                                            </span>
                                        )}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3">
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            {t('projects.demo')}
                                        </a>
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center px-4 py-2 border border-border hover:border-primary text-text hover:text-primary rounded-md transition-colors"
                                            aria-label="GitHub"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Full Stack Section */}
                <div>
                    <h2 className="text-3xl font-bold text-text mb-8 flex items-center gap-4">
                        <span className="w-8 h-1 bg-accent rounded" />
                        Full Stack
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.filter(p => p.category === 'Full Stack').map((project, index) => (
                            <div
                                key={project.id}
                                className="group bg-surface rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 animate-fade-in flex flex-col"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Project Image */}
                                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden shrink-0">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Project Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
                                            {i18n.language === 'es' ? project.titleEs : project.title}
                                        </h3>
                                        <p className="text-text-secondary text-sm line-clamp-3">
                                            {i18n.language === 'es' ? project.descriptionEs : project.description}
                                        </p>

                                        {/* Read More Link if details exist */}
                                        {(project.details || project.detailsEs) && (
                                            <button
                                                onClick={() => setSelectedProject(project)}
                                                className="text-primary text-sm font-medium mt-2 hover:underline flex items-center gap-1"
                                            >
                                                + {i18n.language === 'es' ? 'Más información' : 'More info'}
                                            </button>
                                        )}
                                    </div>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                        {project.technologies.slice(0, 3).map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.technologies.length > 3 && (
                                            <span className="px-2 py-1 bg-surface text-text-secondary text-xs rounded border border-border">
                                                +{project.technologies.length - 3}
                                            </span>
                                        )}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3">
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            {t('projects.demo')}
                                        </a>
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center px-4 py-2 border border-border hover:border-primary text-text hover:text-primary rounded-md transition-colors"
                                            aria-label="GitHub"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details Modal */}
                <Modal
                    isOpen={!!selectedProject}
                    onClose={() => setSelectedProject(null)}
                    title={selectedProject ? (i18n.language === 'es' ? selectedProject.titleEs : selectedProject.title) : ''}
                >
                    {selectedProject && (
                        <div
                            dangerouslySetInnerHTML={{
                                __html: getProjectDetails(selectedProject) || ''
                            }}
                        />
                    )}
                </Modal>
            </div>
        </div>
    );
};

export default Projects;
