import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';

import Home from './pages/Home';
import Artists from './pages/Artists';
import ArtistDetail from './pages/ArtistDetail';
import Arts from './pages/Arts';
import ArtGallery from './pages/ArtGallery';
import ArtworkDetail from './pages/ArtworkDetail';
import Archive from './pages/Archive';
import ExhibitionDetail from './pages/ExhibitionDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import FloatingIcons from './components/FloatingIcons';
import NotFound from './pages/NotFound';

// Admin Components
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminArtists from './pages/admin/AdminArtists';
import AdminArtworks from './pages/admin/AdminArtworks';
import AdminExhibitions from './pages/admin/AdminExhibitions';
import AdminQuotes from './pages/admin/AdminQuotes';
import AdminSettings from './pages/admin/AdminSettings';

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
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <div className="font-sans text-[#1A1A1A] antialiased min-h-screen flex flex-col">
        {/* Only show Navbar & Footer if not an admin route */}
        {!window.location.hash.includes('/admin') && <Navbar />}
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/artists/:id" element={<ArtistDetail />} />
            <Route path="/arts" element={<Arts />} />
            <Route path="/art/:id" element={<ArtworkDetail />} />
            <Route path="/gallery" element={<ArtGallery />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/exhibition/:id" element={<ExhibitionDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<div>Dashboard Home</div>} />
              <Route path="artists" element={<AdminArtists />} />
              <Route path="artworks" element={<AdminArtworks />} />
              <Route path="exhibitions" element={<AdminExhibitions />} />
              <Route path="quotes" element={<AdminQuotes />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route index element={<AdminArtists />} />
            </Route>

            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {!window.location.hash.includes('/admin') && <Footer />}
        {!window.location.hash.includes('/admin') && <FloatingIcons />}

        {/* <footer className="py-8 text-center text-[10px] uppercase tracking-widest text-gray-400 border-t border-gray-200">
          © 2025 Gallery Space Hyderabad. All Rights Reserved.
        </footer> */}

      </div>
      </Router>
    </ErrorBoundary>
  );
};

export default App;