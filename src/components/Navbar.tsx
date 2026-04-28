import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ThemeSelector from './ThemeSelector';

const Navbar: React.FC = () => {
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'es' : 'en';
        i18n.changeLanguage(newLang);
        localStorage.setItem('language', newLang);
    };

    const navLinks = [
        { path: '/', label: t('nav.home') },
        { path: '/about', label: t('nav.about') },
        { path: '/projects', label: t('nav.projects') },
        { path: '/contact', label: t('nav.contact') },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src="/asanzdev logo letras transparente.png"
                            alt="asanzdev logo"
                            className="h-10 w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`transition-colors duration-200 ${isActive(link.path)
                                    ? 'text-primary font-medium'
                                    : 'text-text-secondary hover:text-text'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>


                    {/* Theme & Language Selectors (Desktop) */}
                    <div className="hidden md:flex items-center space-x-4">
                        <ThemeSelector />
                        <button
                            onClick={toggleLanguage}
                            className="px-3 py-1.5 rounded-md bg-surface hover:bg-border transition-colors duration-200 text-sm font-medium text-text"
                        >
                            {i18n.language.toUpperCase()}
                        </button>
                    </div>

                    {/* Mobile Language Button (Visible on Mobile) */}
                    <button
                        onClick={toggleLanguage}
                        className="md:hidden mr-2 px-3 py-1.5 rounded-md bg-surface hover:bg-border transition-colors duration-200 text-sm font-medium text-text"
                    >
                        {i18n.language.toUpperCase()}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-md text-text hover:bg-surface transition-colors"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {mobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-surface border-t border-border">
                    <div className="px-4 py-4 space-y-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block py-2 transition-colors duration-200 ${isActive(link.path)
                                    ? 'text-primary font-medium'
                                    : 'text-text-secondary hover:text-text'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="flex items-center space-x-3 pt-3 border-t border-border">
                            <ThemeSelector align="left" />
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
