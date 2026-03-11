import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArtworks, getImageUrl } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Arts: React.FC = () => {
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch artworks not in the gallery collection
    fetchArtworks(false)
      .then(data => {
        setArtworks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-14 md:mb-24 gap-6 md:gap-8">
        <h1 className="text-3xl md:text-4xl font-serif tracking-wide text-[#1A1A1A]">ARTS CATALOG</h1>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-16 gap-y-12 md:gap-y-16">
        {artworks.map((art: any) => (
          <Link to={`/art/${art.id}`} key={art.id} className="group block">
            <div className="aspect-[4/5] bg-neutral-100 flex items-center justify-center mb-5 overflow-hidden group-relative relative cursor-pointer">
               <img 
                 src={getImageUrl(art.imageUrl)} 
                 alt={`Preview of artwork ${art.title}`} 
                 loading="lazy"
                 decoding="async"
                 className="w-full h-full object-contain object-center p-4 transition-transform duration-500 group-hover:scale-105" 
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