import React from 'react';
import { useTranslation } from 'react-i18next';

const About: React.FC = () => {
    const { t } = useTranslation();

    const skills = {
        frontend: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Tailwind CSS'],
        backend: ['Django', 'Python', 'Langchain', 'FastAPI', 'Node.js'],
        databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'MariaDB'],
        devops: ['Docker', 'AWS', 'GitHub', 'Vercel', 'CI/CD'],
    };

    return (
        <div className="min-h-screen py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="mb-8 relative inline-block group">
                        {/* Terminal Window Frame */}
                        <div className="w-56 h-[15.5rem] bg-surface rounded-lg overflow-hidden border border-border shadow-2xl relative animate-fade-in group-hover:border-primary/50 transition-colors duration-500">
                            {/* Window Header */}
                            <div className="bg-border/30 h-8 flex items-center px-4 gap-2 border-b border-border">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                                <div className="ml-2 text-[10px] font-mono text-text-secondary opacity-50 uppercase tracking-widest">profile.tsx</div>
                            </div>
                            {/* Image Container — square area so the photo isn't cropped */}
                            <div className="relative w-full aspect-square overflow-hidden">
                                <img 
                                    src="/profile.webp" 
                                    alt="Alberto Sanz" 
                                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                                {/* Subtle scanline effect */}
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-primary/5 to-transparent h-2 w-full animate-scanline opacity-20"></div>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-text mb-4">
                        {t('about.title')}
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
                </div>

                {/* Description */}
                <div className="mb-16 animate-slide-up">
                    <div className="bg-surface rounded-lg p-8 border border-border">
                        <p className="text-lg text-text leading-relaxed">
                            {t('about.description')}
                        </p>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-text mb-8 text-center">
                        {t('about.skills.title')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Frontend */}
                        <div className="bg-surface rounded-lg p-6 border border-border hover:border-primary transition-colors duration-300 animate-fade-in">
                            <h3 className="text-xl font-semibold text-primary mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                {t('about.skills.frontend')}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.frontend.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-primary/10 text-primary rounded-md text-sm font-medium border border-primary/20"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Backend */}
                        <div className="bg-surface rounded-lg p-6 border border-border hover:border-accent transition-colors duration-300 animate-fade-in">
                            <h3 className="text-xl font-semibold text-accent mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                                </svg>
                                {t('about.skills.backend')}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.backend.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-accent/10 text-accent rounded-md text-sm font-medium border border-accent/20"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Databases */}
                        <div className="bg-surface rounded-lg p-6 border border-border hover:border-secondary transition-colors duration-300 animate-fade-in">
                            <h3 className="text-xl font-semibold text-secondary mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                                </svg>
                                {t('about.skills.databases')}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.databases.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-secondary/10 text-secondary rounded-md text-sm font-medium border border-secondary/20"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* DevOps */}
                        <div className="bg-surface rounded-lg p-6 border border-border hover:border-primary transition-colors duration-300 animate-fade-in">
                            <h3 className="text-xl font-semibold text-primary mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {t('about.skills.devops')}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.devops.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-primary/10 text-primary rounded-md text-sm font-medium border border-primary/20"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="animate-slide-up">
                    <h2 className="text-3xl font-bold text-text mb-8 text-center">
                        {t('about.values.title')}
                    </h2>
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
                        <p className="text-lg text-text leading-relaxed text-center">
                            {t('about.values.text')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
