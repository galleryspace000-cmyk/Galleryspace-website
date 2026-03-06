import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Artists from './pages/Artists';
import ArtistDetail from './pages/ArtistDetail';
import Arts from './pages/Arts';
import ArtGallery from './pages/ArtGallery';
import ArtworkDetail from './pages/ArtworkDetail';
import YearPage from './pages/YearPage';
import ExhibitionDetail from './pages/ExhibitionDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="font-sans text-[#1A1A1A] antialiased min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/artists/:id" element={<ArtistDetail />} />
            <Route path="/arts" element={<Arts />} />
            <Route path="/art/:id" element={<ArtworkDetail />} />
            <Route path="/gallery" element={<ArtGallery />} />
            <Route path="/archive/:year" element={<YearPage />} />
            <Route path="/exhibition/:id" element={<ExhibitionDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />

        {/* <footer className="py-8 text-center text-[10px] uppercase tracking-widest text-gray-400 border-t border-gray-200">
          © 2025 Gallery Space Hyderabad. All Rights Reserved.
        </footer> */}

       
      </div>
    </Router>
  );
};

export default App;