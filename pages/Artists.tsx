import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArtists, getImageUrl } from '../services/api';

const Artists: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [artists, setArtists] = useState<any[]>([]);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  useEffect(() => {
    fetchArtists().then(setArtists).catch(console.error);
  }, []);

  const sortedArtists = [...artists].sort((a, b) => a.name.localeCompare(b.name));

  const filteredArtists = sortedArtists.filter(artist => {
    const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesLetter = true;
    if (selectedLetter) {
        if (selectedLetter === '#') {
            matchesLetter = !/^[A-Za-z]/.test(artist.name);
        } else {
            matchesLetter = artist.name.toUpperCase().startsWith(selectedLetter);
        }
    }
    
    return matchesSearch && matchesLetter;
  });

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-16 gap-6 md:gap-8">
        <h1 className="text-3xl md:text-4xl font-serif tracking-wide text-[#1A1A1A]">ARTISTS</h1>
        
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 w-full md:w-auto">
            {/* Alphabet Filter */}
            <div className="flex flex-wrap gap-2 md:gap-3 items-center text-sm font-sans text-gray-400">
                {alphabet.map(letter => (
                    <button
                        key={letter}
                        onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
                        className={`hover:text-black transition-colors ${selectedLetter === letter ? 'text-black font-bold border-b border-black' : ''}`}
                    >
                        {letter}
                    </button>
                ))}
                <button
                    onClick={() => setSelectedLetter(selectedLetter === '#' ? null : '#')}
                    className={`hover:text-black transition-colors ${selectedLetter === '#' ? 'text-black font-bold border-b border-black' : ''}`}
                >
                    #
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-64">
            <input 
                type="text" 
                placeholder="SEARCH ARTIST" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-b border-[#1A1A1A] py-2 text-sm focus:outline-none placeholder-gray-500 tracking-widest uppercase"
            />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-16 gap-y-12 md:gap-y-16">
        {filteredArtists.map((artist) => (
          <Link to={`/artists/${artist.id}`} key={artist.id} className="group block">
            <div className="aspect-square overflow-hidden bg-gray-200 mb-4">
              <img 
                src={getImageUrl(artist.imageUrl)} 
                alt={`Portrait of artist ${artist.name}`} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover "
              />
            </div>
            <h2 className="text-lg font-medium tracking-wider group-hover:underline decoration-1 underline-offset-4">
              {artist.name}
            </h2>
          </Link>
        ))}
        {filteredArtists.length === 0 && (
          <p className="text-gray-500 col-span-full">No artists found.</p>
        )}
      </div>
      
    </div>
  );
};

export default Artists;