import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

const YearPage: React.FC = () => {
  const { year } = useParams<{ year: string }>();
  const yearNum = parseInt(year || '2025');
  const [yearExhibitions, setYearExhibitions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/exhibitions')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter((e: any) => new Date(e.startDate).getFullYear() === yearNum);
        setYearExhibitions(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [yearNum]);

  if (loading) return <div className="pt-40 px-8 text-center text-gray-500">Loading Archive...</div>;

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="flex items-baseline gap-4 mb-10 md:mb-16 border-b border-[#1A1A1A] pb-4">
        <h1 className="text-4xl md:text-6xl font-serif text-[#1A1A1A]">{year}</h1>
        <span className="text-sm uppercase tracking-widest text-gray-500">Archive</span>
      </div>

      <div className="space-y-16 md:space-y-20">
        {yearExhibitions.map((exhib) => (
          <div key={exhib.id} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 group">
            <Link to={`/exhibition/${exhib.id}`} className="overflow-hidden block">
              <img 
                src={getImageUrl(exhib.coverImage)} 
                alt={exhib.title} 
                className="w-full h-64 md:h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </Link>
            <div className="flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{new Date(exhib.startDate).toLocaleDateString()} - {new Date(exhib.endDate).toLocaleDateString()}</p>
              <h2 className="text-2xl md:text-3xl font-serif mb-4 md:mb-6 group-hover:underline decoration-1 underline-offset-8">
                <Link to={`/exhibition/${exhib.id}`}>{exhib.title}</Link>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {exhib.description}
              </p>
              <Link 
                to={`/exhibition/${exhib.id}`}
                className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black pb-1 self-start hover:opacity-60"
              >
                View Exhibition
              </Link>
            </div>
          </div>
        ))}

        {yearExhibitions.length === 0 && (
          <div className="text-center py-20 text-gray-400 uppercase tracking-widest">
            No records found for this year.
          </div>
        )}
      </div>
      
    </div>
  );
};

export default YearPage;