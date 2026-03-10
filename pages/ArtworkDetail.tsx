import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

const ArtworkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [art, setArt] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/artworks/${id}`)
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
        <div className="w-full bg-white p-2 md:p-4 shadow-sm">
          <img src={getImageUrl(art.imageUrl)} alt={art.title} className="w-full h-auto block" />
        </div>

        {/* Details Side */}
        <div className="flex flex-col justify-center h-full pt-4 md:pt-8">
          <h1 className="text-2xl md:text-3xl font-serif mb-2">{art.title}</h1>
          <Link to={art.artistId ? `/artists/${art.artistId}` : '#'} className="text-base md:text-lg text-gray-500 italic font-serif mb-8 hover:underline">
            {art.artist?.name || art.artistName}
          </Link>

          <div className="space-y-4 border-t border-b border-gray-200 py-6 md:py-8 mb-8">
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-gray-500 uppercase text-xs font-bold">Medium</span>
              <span className="col-span-2">{art.medium}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-gray-500 uppercase text-xs font-bold">Dimensions</span>
              <span className="col-span-2">{art.dimensions}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm tracking-wide">
              <span className="text-gray-500 uppercase text-xs font-bold">Year</span>
              <span className="col-span-2">{art.year}</span>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-8 font-light">
            {art.description}
          </p>

          <div className="mt-auto">
            {art.isForSale && !art.isGalleryCollection && (
              <>
                <p className="text-xl font-medium mb-4">₹ {art.price}</p>
                <Link to="/contact" className="inline-block bg-[#1A1A1A] text-white px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors w-full md:w-auto text-center">
                  Buy Now
                </Link>
              </>
            )}
            {art.isGalleryCollection && (
              <span className="inline-block border border-[#1A1A1A] px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase w-full md:w-auto text-center cursor-not-allowed opacity-50">
                Not For Sale
              </span>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default ArtworkDetail;