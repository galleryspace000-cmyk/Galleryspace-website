import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileArchiveOpen, setIsMobileArchiveOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileArchiveOpen(false);
    setIsArchiveOpen(false);
  }, [location]);

  // STYLING UPDATE: Added black underline logic for active state
  // We use 'after:' pseudo-elements to create the line
  const navLinkClass = (path: string) => `
    font-serif text-lg text-[#1A1A1A] hover:opacity-60 transition-all relative
    ${location.pathname === path 
      ? 'opacity-100 after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-black' 
      : 'opacity-90'}
  `;

  // Helper boolean to check if any archive sub-page is active
  const isArchiveActive = location.pathname.includes('archive');

  const mobileNavLinkClass = "text-2xl font-serif text-[#1A1A1A] block py-3";

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm z-50 px-6 md:px-[8%] py-4 flex justify-between items-center transition-all">
        
        <Link to="/" className="z-50 block">
          <img 
              src="/lss.jpeg" 
              alt="Gallery Space" 
              className="w-32 md:w-38 h-auto object-contain" 
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-[#1A1A1A]">
          <li><Link to="/" className={navLinkClass('/')}>Home</Link></li>
          <li><Link to="/gallery" className={navLinkClass('/gallery')}>Gallery Collection</Link></li>
          <li 
            className="relative h-full flex items-center cursor-pointer group"
            onMouseEnter={() => setIsArchiveOpen(true)}
            onMouseLeave={() => setIsArchiveOpen(false)}
          >
            {/* Applied the same underline logic here manually based on isArchiveActive */}
            <span className={`font-serif text-lg text-[#1A1A1A] hover:opacity-60 flex items-center gap-1 relative transition-all
              ${isArchiveActive 
                ? 'opacity-100 after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-black' 
                : 'opacity-90'}
            `}>
              Archive
            </span>
            
            {isArchiveOpen && (
              <div className="absolute top-full left-0 pt-4 w-40">
                <div className="bg-white border border-gray-100 shadow-xl py-2 flex flex-col max-h-60 overflow-y-auto custom-scrollbar">
                  {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005,].map((year) => (
                    <Link 
                      key={year}
                      to={`/archive/${year}`}
                      className="block px-6 py-2 text-sm font-serif text-[#555] hover:text-[#1A1A1A] hover:bg-gray-50 transition-colors text-left"
                    >
                      {year}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>
          <li><Link to="/artists" className={navLinkClass('/artists')}>Artists</Link></li>
          <li><Link to="/arts" className={navLinkClass('/arts')}>Artworks</Link></li>
          
          
          {/* Desktop Archive Dropdown */}
          
          <li><Link to="/about" className={navLinkClass('/about')}>About Us</Link></li>
          <li><Link to="/contact" className={navLinkClass('/contact')}>Contact</Link></li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 p-2 text-[#1A1A1A]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden flex flex-col justify-center items-center pt-20 pb-8 px-8 overflow-y-auto`}>
        <ul className="flex flex-col items-center gap-6 text-center w-full">
          <li><Link to="/" className={mobileNavLinkClass}>Home</Link></li>
          <li><Link to="/arts" className={mobileNavLinkClass}>Arts</Link></li>
          <li><Link to="/artists" className={mobileNavLinkClass}>Artists</Link></li>
          
          <li className="w-full flex flex-col items-center">
            <button 
              onClick={() => setIsMobileArchiveOpen(!isMobileArchiveOpen)}
              className={`${mobileNavLinkClass} flex items-center gap-2`}
            >
              Archive
              {isMobileArchiveOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {isMobileArchiveOpen && (
              <div className="flex flex-col gap-4 py-4 bg-gray-50 w-full rounded-none border-t border-b border-gray-100 mt-2">
                {[2025, 2024, 2023, 2022, 2021].map((year) => (
                  <Link 
                    key={year}
                    to={`/archive/${year}`}
                    className="text-lg font-serif text-gray-500 hover:text-black"
                  >
                    {year}
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li><Link to="/gallery" className={mobileNavLinkClass}>Art Gallery</Link></li>
          <li><Link to="/about" className={mobileNavLinkClass}>About Us</Link></li>
          <li><Link to="/contact" className={mobileNavLinkClass}>Contact</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;