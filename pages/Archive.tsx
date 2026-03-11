import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl, API_BASE } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Archive: React.FC = () => {
  const [exhibitions, setExhibitions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('All');

  useEffect(() => {
    fetch(`${API_BASE}/exhibitions`)
      .then(res => res.json())
      .then(data => {
        // Sort by start date descending (newest first)
        const sortedData = data.sort((a: any, b: any) => 
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );
        setExhibitions(sortedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Generate unique years for the dropdown filter
  const availableYears = ['All', ...Array.from(new Set(exhibitions.map(e => new Date(e.startDate).getFullYear().toString())))].sort((a: string, b: string) => {
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return parseInt(b) - parseInt(a);
  });

  // Apply filters
  const filteredExhibitions = exhibitions.filter(exhib => {
    const matchesSearch = exhib.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (exhib.description && exhib.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesYear = selectedYear === 'All' || new Date(exhib.startDate).getFullYear().toString() === String(selectedYear);

    return matchesSearch && matchesYear;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen pt-24 md:pt-40 px-4 md:px-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-16 gap-6 md:gap-8">
        <h1 className="text-3xl md:text-4xl font-serif tracking-wide text-[#1A1A1A]">ARCHIVE</h1>

        {/* Filters Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 w-full md:w-auto">
          {/* Year Dropdown */}
          <div className="relative w-full md:w-auto">
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full bg-transparent border-b border-[#1A1A1A] py-2 text-sm focus:outline-none text-gray-500 tracking-widest uppercase cursor-pointer"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year === 'All' ? 'ALL YEARS' : year}</option>
              ))}
            </select>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="SEARCH ARCHIVE" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-b border-[#1A1A1A] py-2 text-sm focus:outline-none placeholder-gray-500 tracking-widest uppercase"
            />
          </div>
        </div>
      </div>

      <div className="space-y-16 md:space-y-20">
        {filteredExhibitions.map((exhib) => (
          <div key={exhib.id} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 group">
            <Link to={`/exhibition/${exhib.id}`} className="overflow-hidden block">
              <img 
                src={getImageUrl(exhib.coverImage)} 
                alt={exhib.title} 
                className="w-full h-64 md:h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </Link>
            <div className="flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                {new Date(exhib.startDate).toLocaleDateString()} - {new Date(exhib.endDate).toLocaleDateString()}
              </p>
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

        {filteredExhibitions.length === 0 && (
          <div className="text-center py-20 text-gray-400 uppercase tracking-widest">
            {exhibitions.length === 0 ? "No archive records found." : "No exhibitions match your search criteria."}
          </div>
        )}
      </div>
      
    </div>
  );
};

export default Archive;
