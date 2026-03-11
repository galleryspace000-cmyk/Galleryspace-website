import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl, API_BASE } from '../services/api';

const ArtistDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [artist, setArtist] = useState<any>(null);
  const [artistWorks, setArtistWorks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch Artist
    fetch(`${API_BASE}/artists/${id}`)
      .then(res => res.json())
      .then(data => {
        setArtist(data);
        // Also fetch their works
        return fetch(`${API_BASE}/artworks`);
      })
      .then(res => res.json())
      .then((allWorks: any[]) => {
        if(Array.isArray(allWorks)) {
          setArtistWorks(allWorks.filter(a => a.artistId === id));
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="pt-40 px-8">Loading...</div>;

  if (!artist || artist.error) {
    return <div className="pt-40 px-8">Artist not found</div>;
  }

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      {/* Bio Section */}
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center mb-16 md:mb-24">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden shadow-sm mb-8 shrink-0 relative bg-neutral-100">
          <img src={getImageUrl(artist.imageUrl)} alt={artist.name} className="w-full h-full object-cover grayscale" />
        </div>
        <div className="flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-6 md:mb-8 tracking-wide text-[#1A1A1A]">{artist.name}</h1>
          <p className="text-base md:text-lg leading-relaxed text-gray-600 font-light max-w-2xl text-justify md:text-center">
            {artist.bio}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-200 my-12 md:my-16 max-w-6xl mx-auto"></div>

      {/* Works Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-serif mb-8 md:mb-12 text-center text-[#1A1A1A]">Selected Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 place-items-center">
          {artistWorks.map((art) => (
            <Link to={`/art/${art.id}`} key={art.id} className="group cursor-pointer">
              <div className="w-[280px] aspect-[4/5] bg-neutral-100 flex items-center justify-center overflow-hidden mb-4 shadow-sm relative group/img">
                 <img src={getImageUrl(art.imageUrl)} alt={art.title} className="w-full h-full object-contain object-center p-3 transition-transform duration-500 group-hover/img:scale-105" />
              </div>
              <div className="flex flex-col text-center mt-2">
                <h3 className="font-bold text-xs uppercase tracking-[0.2em] mb-1">{art.title}</h3>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">{art.dimensions}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest italic">{art.medium}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default ArtistDetail;