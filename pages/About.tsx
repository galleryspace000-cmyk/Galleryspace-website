import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12 flex justify-center items-center">
      <div className="max-w-3xl text-center">
        <h1 className="text-3xl md:text-4xl font-serif tracking-wide mb-8 md:mb-12">ABOUT GALLERY SPACE</h1>
        
        <div className="space-y-6 md:space-y-8 text-base md:text-lg font-light leading-relaxed text-gray-800">
          <p>
            Nestled in the cultural heart of Hyderabad, <strong>Gallery Space</strong> stands as a sanctuary for contemporary and traditional visual arts. Established with a vision to bridge the gap between historical reverence and modern expression, we provide a platform where art is not just viewed, but experienced.
          </p>
          <p>
            We believe that art is a dialogue—a silent conversation between the creator, the viewer, and the space that holds them both. Our architecture is designed to be invisible, allowing the artwork to command the narrative.
          </p>
          <p>
            Gallery Space is dedicated to valuing significant art, supporting emerging talent from the Deccan region, and maintaining an archive that documents the evolving artistic landscape of our times.
          </p>
        </div>
        
        <div className="mt-12 md:mt-16 pt-8 border-t border-gray-300">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-500">Established 2010 • Hyderabad, India</p>
        </div>
      </div>
      
    </div>
  );
};

export default About;