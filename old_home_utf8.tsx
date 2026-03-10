
import LayeredGalleryBlock from '@/components/LayeredGalleryBlock';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// --- DATA: Famous Painters Quotes & Images ---
const artistQuotes = [
  {
    id: 1,
    author: "Vincent Van Gogh",
    text: "I dream my painting and I paint my dream.",
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    author: "Pablo Picasso",
    text: "Art washes away from the soul the dust of everyday life.",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    author: "Frida Kahlo",
    text: "I never paint dreams or nightmares. I paint my own reality.",
    image: "https://images.unsplash.com/photo-1555461324-42b78a05c742?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    author: "Henri Matisse",
    text: "Creativity takes courage.",
    image: "https://images.unsplash.com/photo-1578926375605-eaf7559b94cf?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 5,
    author: "Claude Monet",
    text: "Color is my day-long obsession, joy and torment.",
    image: "https://images.unsplash.com/photo-1588523326164-92576b25076b?q=80&w=1000&auto=format&fit=crop"
  }
];

const Home: React.FC = () => {
  // --- STATE: Handle Quote Rotation ---
  const [currentIndex, setCurrentIndex] = useState(0);
  // --- STATE: Handle Exhibition Tab Selection ---
  const [activeTab, setActiveTab] = useState('New');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % artistQuotes.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, []);

  const currentQuote = artistQuotes[currentIndex];

  return (
    <div className="w-full bg-white text-[#1A1A1A] font-sans overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-[8%]">
        <div className="flex flex-col md:flex-row items-center w-full max-w-[1400px] gap-12 md:gap-20">
          
          {/* Hero Image */}
          <div className="flex-1 w-full h-[55vh] md:h-[70vh] relative overflow-hidden shadow-sm">
             <img 
               src="/gal.png" 
               alt="Abstract Art" 
               className="w-full h-full object-cover block transition-transform duration-1000 " 
             />
          </div>

          {/* Hero Text */}
          <div className="flex-1 w-full text-center md:text-left pl-0 md:pl-8">
            <h2 className="font-serif font-light text-5xl md:text-7xl mb-8 leading-[1.1] text-[#1A1A1A] tracking-tight">
              Who We Are
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-lg mx-auto md:mx-0 text-justify md:text-left leading-8 font-light">
              Gallery Space exists at the intersection of modern minimalism and profound artistic expression. We are a sanctuary for contemporary thought, dedicated to showcasing abstract narratives and monochromatic depth. We believe that in the quiet of whitespace, art speaks the loudest.
            </p>
          </div>
        </div>
      </section>

      {/* --- EXHIBITION SECTION --- */}
      <section className="py-32 px-[8%] bg-white relative">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-[8%]">
          {/* Image Box */}
          <LayeredGalleryBlock/>
          {/* <div className="flex-1 w-full h-[600px] relative shadow-2xl">
             <img 
               src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop" 
               alt="Shadows & Silhouette Exhibition" 
               className="w-full h-full object-cover block"
             />
             <div className="absolute bottom-0 left-0 bg-white/90 backdrop-blur-md px-6 py-4">
               <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#1A1A1A]">
                 Nov 12 - Dec 24
               </span>
             </div>
          </div> */}

          {/* Details Column */}
          <div className="flex-1 w-full text-center md:text-left flex flex-col items-center md:items-start">
            
            {/* Navigation Tabs */}
            <div className="flex gap-8 mb-10 border-b border-gray-200 pb-3 w-full md:w-auto justify-center md:justify-start">
               {['New', 'Upcoming', 'Past'].map((item) => (
                 <button 
                   key={item} 
                   onClick={() => setActiveTab(item)}
                   className={`text-xs font-bold uppercase tracking-[0.25em] transition-all relative
                     ${activeTab === item ? 'text-[#1A1A1A]' : 'text-gray-400 hover:text-[#1A1A1A]'}
                     ${activeTab === item ? 'after:content-[""] after:absolute after:-bottom-[13px] after:left-0 after:w-full after:h-[2px] after:bg-[#1A1A1A]' : ''}
                   `}
                 >
                   {item}
                 </button>
               ))}
            </div>

            {/* Label */}
            <span className="block text-xl md:text-2xl font-light tracking-wide text-gray-400 mb-4">
              02. Ongoing Exhibition
            </span>
            
            {/* Title */}
            <h2 className="font-serif font-normal text-4xl md:text-5xl mb-6 text-[#1A1A1A]">
              Shadows & Silhouette
            </h2>
            
            <div className="mb-8 font-serif text-xl italic text-gray-500 space-y-1">
              <p>Curated by Elena Vane</p>
              <p>Main Hall, Floor 2</p>
            </div>
            
            <p className="text-gray-600 mb-10 font-light leading-relaxed max-w-md mx-auto md:mx-0 text-lg">
              An exploration of light deprivation and the shapes that emerge from darkness. This collection features works from five international sculptors.
            </p>
            
            <Link to="/exhibition/1" 
                  className="group inline-block px-10 py-4 border border-[#1A1A1A] text-xs font-bold tracking-[0.2em] uppercase transition-all hover:bg-[#1A1A1A] hover:text-white">
              View Exhibition
            </Link>
          </div>
        </div>
      </section>

      {/* --- QUOTE SECTION (FIXED HEIGHT) --- */}
      {/* Changed py-40 to h-[600px] to prevent layout jumping */}
      <section className="h-[600px] px-[8%] bg-[#FAFAFA] border-t border-gray-100 flex flex-col items-center justify-center text-center transition-all duration-500">
        
        {/* Author Image */}
        <div className="w-24 h-24 mb-8 rounded-full overflow-hidden border border-gray-200 shadow-inner">
           <img 
              src={currentQuote.image} 
              alt={currentQuote.author} 
              className="w-full h-full object-cover grayscale" 
            />
        </div>

        {/* Quote Text */}
        <h3 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] italic leading-tight mb-8 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          "{currentQuote.text}"
        </h3>

        {/* Author Divider & Name */}
        <div className="flex items-center gap-6 mt-2">
           <span className="h-[1px] w-12 bg-neutral-300"></span>
           <span className="text-xs font-sans tracking-[0.25em] uppercase text-neutral-500 font-medium">
             {currentQuote.author}
           </span>
           <span className="h-[1px] w-12 bg-neutral-300"></span>
        </div>

      </section>

      {/* --- SOCIAL SIDEBAR --- */}
     

      {/* --- FOOTER --- */}
    </div>
  );
};

export default Home;
