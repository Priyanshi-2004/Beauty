import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingCTA from './components/FloatingCTA';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Bridal from './pages/Bridal';
import HairStudio from './pages/HairStudio';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Dynamic SEO title & description updates
    const pageTitles = {
      home: "Luxe Beauty Studio | Luxury Beauty Salon, Spa & Makeup",
      about: "About Us | Luxe Beauty Studio & Luxury Spa",
      services: "Salon & Spa Services | Luxe Beauty Studio",
      bridal: "Luxury Bridal Makeup & Wedding Hair | Luxe Beauty Studio",
      'hair-studio': "Artistic Hair Salon & Coloring | Luxe Hair Studio",
      packages: "Beauty & Bridal Packages | Luxe Beauty Studio",
      gallery: "Beauty Transformations Portfolio | Luxe Gallery",
      blog: "Skincare, Hair & Beauty Tips | Luxe Journal",
      contact: "Book Appointment & Location | Contact Luxe Studio"
    };
    
    const pageDescriptions = {
      home: "Step into Luxe Beauty Studio. Premium luxury hair styling, facial skincare treatments, manicure/nail art, and makeup services in New York.",
      about: "Learn about Luxe Beauty Studio's philosophy, certified beauty experts, and history of delivering premium skincare and hair designs.",
      services: "Browse our 12 luxury services from HD bridal makeup to hot stone massage spa therapies.",
      bridal: "Renowned bridal makeup and wedding hairdressing by master artist Zara Croft in private dressing suites.",
      'hair-studio': "Transform your look with precision cuts, balayage, and restorative keratin hair spa therapies with Marcus Vance.",
      packages: "Save on luxury services with Basic, Premium, and Luxury Bridal packages with side-by-side comparison.",
      gallery: "Real transformations, makeup makeovers, nail art, and hair coloring portfolios from Luxe Studio.",
      blog: "Read our beauty journal for summer hair care tips, bridal skincare preparation timelines, and red carpet makeup trends.",
      contact: "Find business hours, map directions, and book your online salon or spa appointment."
    };

    document.title = pageTitles[currentPage] || "Luxe Beauty Studio";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', pageDescriptions[currentPage] || "Luxury Salon & Spa");
  }, [currentPage]);

  // Page switcher router mapping
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'bridal':
        return <Bridal />;
      case 'hair-studio':
        return <HairStudio />;
      case 'packages':
        return <Packages />;
      case 'gallery':
        return <Gallery />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-luxury-neutral">
      
      {/* Dynamic Navbar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Active Page View */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Booking Overlay Modal */}
      <BookingModal />

      {/* Floating CTA Widgets (WhatsApp + Booking) */}
      <FloatingCTA />

    </div>
  );
}
