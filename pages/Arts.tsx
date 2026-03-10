import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArtworks, getImageUrl } from '../services/api';

const Arts: React.FC = () => {
  const [artworks, setArtworks] = useState<any[]>([]);

  useEffect(() => {
    // Fetch artworks not in the gallery collection
    fetchArtworks(false).then(setArtworks).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen pt-35 md:pt-40 px-4 md:px-8 pb-12">
      <h1 className="text-3xl md:text-4xl font-serif tracking-wide mb-10 md:mb-16">ARTS CATALOG</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 md:gap-y-16 place-items-center">
        {artworks.map((art: any) => (
          <Link to={`/art/${art.id}`} key={art.id} className="group block">
            <div className="w-[350px] aspect-[4/5] bg-gray-100 mb-5 overflow-hidden">
               <img 
                 src={getImageUrl(art.imageUrl)} 
                 alt={art.title} 
                 loading="lazy"
                 className="w-full h-full object-cover " 
               />
            </div>
            <div className="space-y-1 border-l-2 border-transparent group-hover:border-[#1A1A1A] pl-3 transition-colors duration-300">
              <h3 className="font-bold text-sm uppercase tracking-wider">{art.title}</h3>
              <p className="text-xs text-gray-600 font-serif italic">{art.artist?.name || art.artistName}</p>
              <div className="flex gap-4 text-[10px] tracking-widest text-gray-400 uppercase mt-1">
                <span>{art.dimensions}</span>
                <span>{art.medium}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
     
    </div>
  );
};

export default Arts;