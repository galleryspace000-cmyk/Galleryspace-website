import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinkClass = (path: string) => `
    font-serif text-lg text-[#1A1A1A] hover:opacity-60 transition-all relative
    ${location.pathname === path 
      ? 'opacity-100 after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-black' 
      : 'opacity-90'}
  `;

  const isArchiveActive = location.pathname.includes('/archive');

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

        <ul className="hidden md:flex items-center gap-10 text-[#1A1A1A]">
          <li><Link to="/" className={navLinkClass('/')}>Home</Link></li>
          <li><Link to="/gallery" className={navLinkClass('/gallery')}>Gallery Collection</Link></li>
          <li>
            <Link 
              to="/archive" 
              className={`font-serif text-lg text-[#1A1A1A] hover:opacity-60 flex items-center gap-1 relative transition-all
                ${isArchiveActive 
                  ? 'opacity-100 after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-black' 
                  : 'opacity-90'}
              `}
            >
              Archive
            </Link>
          </li>
          <li><Link to="/artists" className={navLinkClass('/artists')}>Artists</Link></li>
          <li><Link to="/arts" className={navLinkClass('/arts')}>Artworks</Link></li>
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
          
          <li><Link to="/archive" className={mobileNavLinkClass}>Archive</Link></li>

          <li><Link to="/gallery" className={mobileNavLinkClass}>Art Gallery</Link></li>
          <li><Link to="/about" className={mobileNavLinkClass}>About Us</Link></li>
          <li><Link to="/contact" className={mobileNavLinkClass}>Contact</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;