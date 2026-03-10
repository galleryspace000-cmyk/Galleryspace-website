import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

const ArtistDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [artist, setArtist] = useState<any>(null);
  const [artistWorks, setArtistWorks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch Artist
    fetch(`http://localhost:5000/api/artists/${id}`)
      .then(res => res.json())
      .then(data => {
        setArtist(data);
        // Also fetch their works
        return fetch('http://localhost:5000/api/artworks');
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
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24">
        <div className="md:col-span-4">
           <img src={getImageUrl(artist.imageUrl)} alt={artist.name} className="w-full h-auto " />
        </div>
        <div className="md:col-span-8 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-6 md:mb-8">{artist.name}</h1>
          <p className="text-base md:text-lg leading-relaxed text-gray-700 max-w-2xl mb-8">
            {artist.bio}
          </p>
          <div className="text-sm tracking-widest uppercase space-y-2">
            <p><span className="text-gray-500">Email:</span> {artist.contactEmail}</p>
            <p><span className="text-gray-500">Phone:</span> {artist.phone}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 my-12 md:my-16"></div>

      {/* Works Section */}
      <h2 className="text-2xl font-serif mb-8 md:mb-12">Selected Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-16 gap-y-16">
        {artistWorks.map((art) => (
          <Link to={`/art/${art.id}`} key={art.id} className="group cursor-pointer">
            <div className="w-full overflow-hidden mb-4">
               <img src={getImageUrl(art.imageUrl)} alt={art.title} className="w-full h-auto object-cover group-hover:opacity-80 transition-opacity" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-sm uppercase tracking-wide">{art.title}</h3>
              <p className="text-xs text-gray-500">{art.dimensions}</p>
              <p className="text-xs text-gray-500">{art.medium}</p>
            </div>
          </Link>
        ))}
      </div>
      
    </div>
  );
};

export default ArtistDetail;