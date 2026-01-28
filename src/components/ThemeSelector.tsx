import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from 'react-i18next';

interface ThemeSelectorProps {
    align?: 'left' | 'right';
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ align = 'right' }) => {
    const { theme, setTheme, availableThemes } = useTheme();
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md bg-surface hover:bg-border transition-colors duration-200 text-sm font-medium text-text"
            >
                <span>{theme.icon}</span>
                <span className="hidden lg:inline">{theme.name}</span>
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
                            {t('theme.select')}
                        </div>
                        {availableThemes.map((themeOption) => (
                            <button
                                key={themeOption.id}
                                onClick={() => {
                                    setTheme(themeOption);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center space-x-3 px-3 py-2.5 transition-colors ${theme.id === themeOption.id
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-text hover:bg-border'
                                    }`}
                            >
                                <span className="text-xl">{themeOption.icon}</span>
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-medium">{themeOption.name}</div>
                                </div>
                                {theme.id === themeOption.id && (
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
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
