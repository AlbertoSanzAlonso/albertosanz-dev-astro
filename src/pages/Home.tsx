import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedBackground from '../components/AnimatedBackground';

const Home: React.FC = () => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <AnimatedBackground />

            <div className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}>
                {/* Main Title / Logo */}
                <div className="flex justify-center -mb-10 sm:-mb-20 md:-mb-32">
                    <img
                        src="/asanzdev logo transparente.png"
                        alt="asanzdev logo"
                        className="h-64 sm:h-96 md:h-[32rem] w-auto object-contain animate-glow"
                    />
                </div>

                {/* Tagline */}
                <p className="text-xl sm:text-2xl md:text-3xl text-text-secondary mb-4 font-light">
                    {t('home.tagline')}
                </p>

                {/* Subtitle */}
                <p className="text-lg sm:text-xl text-accent font-medium mb-8">
                    {t('home.subtitle')}
                </p>

                {/* Introduction */}
                <p className="text-base sm:text-lg text-text max-w-2xl mx-auto mb-12 leading-relaxed">
                    {t('home.intro')}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/projects"
                        className="group relative px-8 py-3 bg-primary text-white rounded-lg font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
                    >
                        <span className="relative z-10">{t('home.cta.projects')}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>

                    <Link
                        to="/contact"
                        className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-medium transition-all duration-300 hover:bg-primary hover:text-white hover:scale-105"
                    >
                        {t('home.cta.contact')}
                    </Link>
                </div>


            </div>
        </div>
    );
};

export default Home;
