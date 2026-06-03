import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, MapPin, Phone } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Bridal Makeup', id: 'bridal' },
    { name: 'Hair Studio', id: 'hair-studio' },
    { name: 'Packages', id: 'packages' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top micro bar for branding info */}
      <div className="bg-luxury-dark text-[11px] text-[#C5A880] tracking-widest py-2 px-4 md:px-12 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1">
            <MapPin size={12} /> 5th Avenue, Luxury District, NY
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1">
            <Phone size={12} /> +1 (555) 789-LUXE
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Mon - Sat: 9:00 AM - 8:00 PM</span>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-[#FFF0F2]/50 py-3' 
          : 'bg-white/40 backdrop-blur-sm border-b border-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Brand Logo */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-1.5 cursor-pointer group"
            >
              <Sparkles className="text-luxury-rose group-hover:rotate-45 transition-transform duration-500" size={20} />
              <div className="flex flex-col">
                <span className="font-serif text-lg md:text-2xl tracking-widest font-semibold text-luxury-dark uppercase">
                  Luxe Beauty
                </span>
                <span className="text-[9px] tracking-[0.25em] text-luxury-rose uppercase font-medium -mt-1">
                  Studio &amp; Spa
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-xs uppercase tracking-widest font-medium transition-colors relative py-2 ${
                    currentPage === link.id
                      ? 'text-luxury-rose font-semibold'
                      : 'text-luxury-dark hover:text-luxury-rose'
                  }`}
                >
                  {link.name}
                  {currentPage === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-luxury-rose animate-fade-in" />
                  )}
                </button>
              ))}
              
              <button 
                onClick={() => {
                  const event = new CustomEvent('open-booking-modal');
                  window.dispatchEvent(event);
                }}
                className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-2.5 px-5 rounded-none transition-all duration-300 border border-transparent hover:border-luxury-rose shadow-md"
              >
                Book Now
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-luxury-dark hover:text-luxury-rose focus:outline-none transition-colors"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[96px] bottom-0 bg-white/95 backdrop-blur-lg z-30 animate-fade-in border-t border-[#FFF0F2]">
            <div className="pt-8 pb-12 px-6 flex flex-col justify-between h-full max-h-[80vh] overflow-y-auto">
              <div className="flex flex-col space-y-5">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`text-left text-sm uppercase tracking-widest font-semibold py-3 border-b border-[#FFF0F2] transition-all ${
                      currentPage === link.id
                        ? 'text-luxury-rose pl-2 border-l-2 border-l-luxury-rose'
                        : 'text-luxury-dark hover:text-luxury-rose'
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => {
                  setIsOpen(false);
                  const event = new CustomEvent('open-booking-modal');
                  window.dispatchEvent(event);
                }}
                className="w-full bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-4 text-center mt-6 transition-all duration-300 font-semibold"
              >
                Book An Appointment
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
