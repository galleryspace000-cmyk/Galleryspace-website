import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArtworks, getImageUrl } from '../services/api';

const ArtGallery: React.FC = () => {
  const [collection, setCollection] = useState<any[]>([]);

  useEffect(() => {
    fetchArtworks(true).then(setCollection).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12 bg-[#F5F5F5]">
      
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16 place-items-center">
        {collection.map((art) => (
          <Link to={`/art/${art.id}`} key={art.id} className="group block">
             <div className="w-[300px] aspect-[4/5] bg-neutral-100 flex items-center justify-center mb-5 overflow-hidden shadow-sm group/img cursor-pointer relative">
               <img 
                 src={getImageUrl(art.imageUrl)} 
                 alt={art.title} 
                 loading="lazy"
                 className="w-full h-full object-contain object-center p-4 transition-transform duration-500 group-hover/img:scale-105" 
               />
            </div>
            <div className="text-center">
              <h3 className="font-bold text-sm uppercase tracking-wider mb-1">{art.title}</h3>
              <p className="text-xs text-gray-500 mb-1">{art.year}</p>
              <p className="text-[10px] tracking-widest uppercase text-gray-400">Gallery Space Collection</p>
            </div>
          </Link>
        ))}
      </div>
      
    </div>
  );
};

export default ArtGallery;