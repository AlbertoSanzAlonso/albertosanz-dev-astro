import React, { useState, useRef, useEffect } from 'react';
import { themes, defaultTheme, Theme } from '../config/themes';

interface ThemeSelectorProps {
    align?: 'left' | 'right';
    selectLabel?: string;
}

const applyThemeVariables = (theme: Theme) => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-border', theme.colors.border);
};

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ align = 'right', selectLabel = 'Select Theme' }) => {
    const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const savedThemeId = localStorage.getItem('theme');
        const found = themes.find(t => t.id === savedThemeId) || defaultTheme;
        setCurrentTheme(found);
        applyThemeVariables(found);

        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelectTheme = (newTheme: Theme) => {
        setCurrentTheme(newTheme);
        localStorage.setItem('theme', newTheme.id);
        applyThemeVariables(newTheme);
        window.dispatchEvent(new CustomEvent('theme-changed', { detail: newTheme }));
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                aria-label={selectLabel}
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md bg-surface hover:bg-border transition-colors duration-200 text-sm font-medium text-text cursor-pointer"
            >
                <span>{currentTheme.icon}</span>
                <span className="hidden lg:inline">{currentTheme.name}</span>
                <svg
                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-2 w-56 bg-surface rounded-lg shadow-lg border border-border overflow-hidden animate-fade-in z-50`}>
                    <div className="py-2">
                        <div className="px-3 py-2 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                            {selectLabel}
                        </div>
                        {themes.map((themeOption) => (
                            <button
                                key={themeOption.id}
                                type="button"
                                onClick={() => handleSelectTheme(themeOption)}
                                className={`w-full flex items-center space-x-3 px-3 py-2.5 transition-colors cursor-pointer text-left ${currentTheme.id === themeOption.id
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-text hover:bg-border'
                                    }`}
                            >
                                <span className="text-lg">{themeOption.icon}</span>
                                <div className="flex-1">
                                    <div className="text-sm font-medium">{themeOption.name}</div>
                                    <div className="flex space-x-1 mt-1">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: themeOption.colors.primary }}
                                        />
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: themeOption.colors.secondary }}
                                        />
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: themeOption.colors.accent }}
                                        />
                                    </div>
                                </div>
                                {currentTheme.id === themeOption.id && (
                                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThemeSelector;
