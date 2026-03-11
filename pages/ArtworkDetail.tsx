import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl, API_BASE } from '../services/api';

const ArtworkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [art, setArt] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/artworks/${id}`)
      .then(res => res.json())
      .then(data => {
        setArt(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="pt-40 px-8">Loading...</div>;
  if (!art || art.error) return <div className="pt-40 px-8">Artwork not found</div>;

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-20 flex flex-col items-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
        
        {/* Image Side */}
        <div className="w-full flex justify-center md:justify-end">
          <div 
             className="w-full max-w-[450px] aspect-[4/5] bg-neutral-100 p-4 shadow-sm relative group cursor-pointer flex items-center justify-center overflow-hidden"
             onClick={() => setIsPreviewOpen(true)}
          >
            <img 
              src={getImageUrl(art.imageUrl)} 
              alt={`Detailed view of ${art.title} by ${art.artist?.name || art.artistName}`} 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white/90 text-black px-6 py-2 text-xs font-bold tracking-[0.2em] shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">PREVIEW</span>
            </div>
          </div>
        </div>

        {/* Details Side */}
        <div className="flex flex-col justify-center h-full pt-4 md:pt-0">
          
          <Link to={art.artistId ? `/artists/${art.artistId}` : '#'} className="text-2xl md:text-3xl font-serif mb-4 text-[#1A1A1A] hover:underline hover:text-gray-600 transition-colors inline-block w-max">
            {art.artist?.name || art.artistName}
          </Link>

          <p className="text-gray-600 leading-relaxed max-w-lg mb-8 font-light text-sm md:text-base">
            {art.artist?.bio?.substring(0, 180)}...
          </p>

          <h2 className="text-xl md:text-2xl font-serif mb-6 text-[#1A1A1A]">{art.title}</h2>

          <div className="space-y-4 border-t border-b border-gray-200 py-6 md:py-8 mb-8">
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-[#1A1A1A] uppercase text-xs font-bold">Medium</span>
              <span className="col-span-2">{art.medium}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-[#1A1A1A] uppercase text-xs font-bold">Size</span>
              <span className="col-span-2">{art.dimensions}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-[#1A1A1A] uppercase text-xs font-bold">Year</span>
              <span className="col-span-2">{art.year}</span>
            </div>
          </div>

          <div className="mt-8">
            {!art.isGalleryCollection && art.isForSale ? (
              <a 
                href={`https://wa.me/918801768585?text=${encodeURIComponent(`Hello, I'm enquiring about the artwork "${art.title}".\n\nLink: ${window.location.href}`)}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-[#1A1A1A] text-white px-10 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors w-full md:w-auto text-center shadow-md"
              >
                Enquire
              </a>
            ) : (
              <span className="inline-block bg-neutral-100 text-gray-400 px-10 py-3 text-xs font-bold tracking-[0.2em] uppercase w-full md:w-auto text-center cursor-not-allowed border border-gray-200">
                Unavailable / Sold
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Full Screen Image Modal */}
      {isPreviewOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setIsPreviewOpen(false)}
        >
          <button 
            onClick={() => setIsPreviewOpen(false)}
            className="absolute top-8 left-8 text-white/50 hover:text-white transition-colors z-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <img 
            src={getImageUrl(art.imageUrl)} 
            alt={`Fullscreen preview of ${art.title}`} 
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-full object-contain cursor-default"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Icons moved to global component */}
    </div>
  );
};

export default ArtworkDetail;