import React from 'react';
import { Link } from 'react-router-dom';

const FloatingLogo: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <Link 
        to="/" 
        className="relative group pointer-events-auto block"
        aria-label="Go to home"
      >
        {/* Subtle glow effect behind the logo */}
        <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <img
          src="/asanzdev logo transparente.png"
          alt="asanzdev logo"
          className="h-10 sm:h-12 w-auto object-contain opacity-40 hover:opacity-100 transition-all duration-300 transform hover:scale-110"
          draggable={false}
        />
      </Link>
    </div>
  );
};

export default FloatingLogo;
