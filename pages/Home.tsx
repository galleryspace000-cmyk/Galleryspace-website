
import LayeredGalleryBlock from '@/components/LayeredGalleryBlock';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchSettings, fetchExhibitions, fetchQuotes, getImageUrl } from '../services/api';

const Home: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('New');

  const [settings, setSettings] = useState<any>({});
  const [exhibitions, setExhibitions] = useState<any[]>([]);
  const [artistQuotes, setArtistQuotes] = useState<any[]>([]);

  useEffect(() => {
    fetchSettings().then(setSettings).catch(console.error);
    fetchExhibitions().then(setExhibitions).catch(console.error);
    fetchQuotes().then(setArtistQuotes).catch(console.error);
  }, []);

  useEffect(() => {
    if (artistQuotes.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % artistQuotes.length);
    }, 3000); 
    return () => clearInterval(interval);
  }, [artistQuotes.length]);

  // Filter exhibitions based on the active tab
  const getFilteredExhibition = () => {
    if (exhibitions.length === 0) return null;
    
    const now = new Date();

    if (activeTab === 'New') {
      const ongoing = exhibitions.find(e => new Date(e.startDate) <= now && new Date(e.endDate) >= now);
      if (ongoing) return ongoing;
      
      const upcoming = [...exhibitions]
        .filter(e => new Date(e.startDate) > now)
        .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
      if (upcoming.length > 0) return upcoming[0];
      
      const past = [...exhibitions]
        .filter(e => new Date(e.endDate) < now)
        .sort((a, b) => new Date(b.endDate).getTime() - new Date(a.endDate).getTime());
      if (past.length > 0) return past[0];
      
      return exhibitions[0];
    } else if (activeTab === 'Upcoming') {
      const upcoming = [...exhibitions]
        .filter(e => new Date(e.startDate) > now)
        .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
      return upcoming.length > 0 ? upcoming[0] : null;
    } else if (activeTab === 'Past') {
      const past = [...exhibitions]
        .filter(e => new Date(e.endDate) < now)
        .sort((a, b) => new Date(b.endDate).getTime() - new Date(a.endDate).getTime());
      return past.length > 0 ? past[0] : null;
    }
    return exhibitions[0];
  };

  const currentExhibition = getFilteredExhibition();
  const currentQuote = artistQuotes[currentIndex];

  const getExhibitionStatusLabel = (exhibition: any) => {
    if (!exhibition) return '';
    const now = new Date();
    const start = new Date(exhibition.startDate);
    const end = new Date(exhibition.endDate);
    if (start <= now && end >= now) return 'Ongoing';
    if (start > now) return 'Upcoming';
    if (end < now) return 'Past';
    return '';
  };

  return (
    <div className="w-full bg-white text-[#1A1A1A] font-sans overflow-x-hidden">
      
      <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-[8%]">
        <div className="flex flex-col md:flex-row items-center w-full max-w-[1400px] gap-12 md:gap-20">
          
          {/* Hero Image */}
          <div className="flex-1 w-full h-[55vh] md:h-[70vh] relative overflow-hidden shadow-sm">
             <img 
               src={getImageUrl(settings.hero_image)} 
               alt={settings.hero_title || "GallerySpace Welcome Hero"} 
               loading="lazy"
               decoding="async"
               className="w-full h-full object-cover block transition-transform duration-1000 " 
             />
          </div>

          {/* Hero Text */}
          <div className="flex-1 w-full text-center md:text-left pl-0 md:pl-8">
            <h2 className="font-serif font-light text-5xl md:text-7xl mb-8 leading-[1.1] text-[#1A1A1A] tracking-tight">
              Who We Are
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-lg mx-auto md:mx-0 text-justify md:text-left leading-8 font-light">
              {settings.hero_description || 'Step into a world where every canvas tells a story...'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-[8%] bg-white relative">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-[8%]">
          {/* Image Box */}
          <LayeredGalleryBlock exhibition={currentExhibition} />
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

              {currentExhibition ? (
                <>
                  <span className="block text-xl md:text-2xl font-light tracking-wide text-gray-400 mb-4 uppercase">
                    {getExhibitionStatusLabel(currentExhibition)} Exhibition
                  </span>
                  
                  <h2 className="font-serif font-normal text-4xl md:text-5xl mb-6 text-[#1A1A1A]">
                    {currentExhibition.title}
                  </h2>
                  
                  <div className="mb-8 font-serif text-xl italic text-gray-500 space-y-1">
                    <p>{new Date(currentExhibition.startDate).toLocaleDateString()} - {new Date(currentExhibition.endDate).toLocaleDateString()}</p>
                    <p>{currentExhibition.location}</p>
                  </div>
                  
                  <p className="text-gray-600 mb-10 font-light leading-relaxed max-w-md mx-auto md:mx-0 text-lg">
                    {currentExhibition.description.substring(0, 150)}...
                  </p>
                  
                  <Link to={`/exhibition/${currentExhibition.id}`} 
                        className="group inline-block px-10 py-4 border border-[#1A1A1A] text-xs font-bold tracking-[0.2em] uppercase transition-all hover:bg-[#1A1A1A] hover:text-white">
                    View Exhibition
                  </Link>
                </>
              ) : (
                <p>No {activeTab.toLowerCase()} exhibitions currently available.</p>
              )}
            </div>
        </div>
      </section>

      <section className="h-[600px] px-[8%] bg-[#FAFAFA] border-t border-gray-100 flex flex-col items-center justify-center text-center transition-all duration-500">
        
        {artistQuotes.length > 0 && currentQuote && (
          <div key={currentIndex} className="w-full flex flex-col items-center animate-in fade-in zoom-in-95 duration-700">
            <div className="w-24 h-24 mb-8 rounded-full overflow-hidden border border-gray-200 shadow-inner flex items-center justify-center bg-gray-200">
               <img 
                 src={currentQuote.imageUrl || getImageUrl(currentQuote.imageUrl)} 
                 alt={`Portrait of ${currentQuote.artist}`} 
                 loading="lazy"
                 decoding="async"
                 className="w-full h-full object-cover grayscale" 
               />
            </div>

            <h3 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] italic leading-tight mb-8 max-w-3xl">
              "{currentQuote.line}"
            </h3>

            <div className="flex items-center gap-6 mt-2">
               <span className="h-[1px] w-12 bg-neutral-300"></span>
               <span className="text-xs font-sans tracking-[0.25em] uppercase text-neutral-500 font-medium">
                 {currentQuote.artist}
               </span>
               <span className="h-[1px] w-12 bg-neutral-300"></span>
            </div>
          </div>
        )}

      </section>

    </div>
  );
};

export default Home;