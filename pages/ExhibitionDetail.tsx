import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl, API_BASE } from '../services/api';

const ExhibitionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [exhib, setExhib] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/exhibitions/${id}`)
      .then(res => res.json())
      .then(data => {
        setExhib(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="pt-40 px-8">Loading...</div>;
  if (!exhib || exhib.error) return <div className="pt-40 px-8">Exhibition not found</div>;

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">{new Date(exhib.startDate).toLocaleDateString()} - {new Date(exhib.endDate).toLocaleDateString()}</p>
          <h1 className="text-3xl md:text-5xl font-serif mb-6 md:mb-8 text-[#1A1A1A]">{exhib.title}</h1>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm uppercase tracking-widest border-t border-b border-gray-200 py-4">
            <span>{new Date(exhib.startDate).getFullYear()}</span>
            <span>{exhib.artworks?.length || 0} Artworks</span>
            <span>{exhib.location}</span>
          </div>
        </div>

        <img 
          src={getImageUrl(exhib.detailImage || exhib.coverImage)} 
          alt={`Full view of the ${exhib.title} exhibition`} 
          loading="lazy"
          decoding="async"
          className="w-full h-auto mb-10 md:mb-16 shadow-lg object-cover max-h-[70vh]" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-20">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">About the Event</h3>
            <p className="text-gray-700 leading-relaxed text-justify">
              {exhib.description}
            </p>
          </div>
          <div className="bg-white p-6 md:p-8 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-400">Curator's Note / Perspective</h3>
            <p className="text-gray-800 leading-relaxed font-serif italic text-base md:text-lg">
              "{exhib.curatorNotes || exhib.description}"
            </p>
          </div>
        </div>

        <h3 className="text-2xl font-serif text-center mb-8 md:mb-12">Exhibition Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {exhib.artworks && exhib.artworks.map((ea: any) => {
            const art = ea.artwork;
            if (!art) return null;
            return (
              <Link to={`/art/${art.id}`} key={art.id} className="block group">
                <img 
                  src={getImageUrl(art.imageUrl)} 
                  alt={`Artwork titled ${art.title} in the ${exhib.title} exhibition`} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 object-cover mb-4 grayscale group-hover:grayscale-0 transition-all duration-500" 
                />
                <p className="text-center text-xs font-bold uppercase tracking-wide">{art.title}</p>
              </Link>
            )
          })}
        </div>
      </div>
      
    </div>
  );
};

export default ExhibitionDetail;