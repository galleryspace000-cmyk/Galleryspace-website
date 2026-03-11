import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-white text-center">
      <h1 className="font-serif text-8xl md:text-9xl text-[#1A1A1A] mb-4">404</h1>
      <h2 className="font-serif text-2xl md:text-3xl text-gray-500 mb-8 tracking-widest uppercase">
        Page Not Found
      </h2>
      <p className="font-sans text-gray-400 max-w-md mx-auto mb-12 leading-relaxed">
        The artwork or exhibition you are looking for has been moved, removed, or never existed in our collection.
      </p>
      
      <Link 
        to="/" 
        className="px-10 py-4 border border-[#1A1A1A] text-xs font-bold tracking-[0.2em] uppercase text-[#1A1A1A] transition-all hover:bg-[#1A1A1A] hover:text-white"
      >
        Return to Gallery
      </Link>
    </div>
  );
};

export default NotFound;
