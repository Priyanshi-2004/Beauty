import React, { useState } from 'react';
import { Sparkles, Instagram, Facebook, Mail, Phone, MapPin, Send, Check } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleQuickLink = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-dark text-white pt-16 pb-8 border-t border-[#C5A880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand details */}
          <div>
            <div className="flex items-center gap-1.5 mb-6 cursor-pointer" onClick={() => handleQuickLink('home')}>
              <Sparkles className="text-luxury-rose" size={20} />
              <div className="flex flex-col">
                <span className="font-serif text-xl tracking-widest font-semibold text-white uppercase">
                  Luxe Beauty
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#C5A880] uppercase font-medium -mt-1">
                  Studio &amp; Spa
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
              Step into a sanctuary of elegance. We offer premium salon, spa, hair design, and makeup services tailored to bring out your ultimate radiance.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-[#1E1E1E] hover:bg-luxury-rose text-[#C5A880] hover:text-white p-2.5 transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-[#1E1E1E] hover:bg-luxury-rose text-[#C5A880] hover:text-white p-2.5 transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="mailto:info@luxebeautystudio.com" className="bg-[#1E1E1E] hover:bg-luxury-rose text-[#C5A880] hover:text-white p-2.5 transition-all duration-300">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-md tracking-wider mb-6 text-[#C5A880] font-semibold uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400 font-light">
              <li>
                <button onClick={() => handleQuickLink('home')} className="hover:text-luxury-rose transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('about')} className="hover:text-luxury-rose transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('services')} className="hover:text-luxury-rose transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('bridal')} className="hover:text-luxury-rose transition-colors">
                  Bridal Makeup
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('packages')} className="hover:text-luxury-rose transition-colors">
                  Beauty Packages
                </button>
              </li>
              <li>
                <button onClick={() => handleQuickLink('gallery')} className="hover:text-luxury-rose transition-colors">
                  Photo Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div>
            <h4 className="font-serif text-md tracking-wider mb-6 text-[#C5A880] font-semibold uppercase">
              Visit Our Studio
            </h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="text-luxury-rose shrink-0 mt-0.5" />
                <span>124 Luxury Avenue, Suite 500, New York, NY 10012</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-luxury-rose shrink-0" />
                <span>+1 (555) 789-LUXE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-luxury-rose shrink-0" />
                <span>appointments@luxebeautystudio.com</span>
              </li>
              <li className="pt-2 border-t border-white/5">
                <span className="block text-[#C5A880] text-xs uppercase tracking-wider mb-1">Business Hours:</span>
                <span className="block text-xs">Mon - Sat: 9:00 AM - 8:00 PM</span>
                <span className="block text-xs text-rose-300">Sunday: Closed (Available for Bridal booking only)</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-serif text-md tracking-wider mb-6 text-[#C5A880] font-semibold uppercase">
              Join The Club
            </h4>
            <p className="text-sm text-gray-400 font-light leading-relaxed mb-4">
              Subscribe to receive updates on styling trends, skincare guides, and exclusive luxury promotions.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1E1E1E] text-white border border-[#C5A880]/30 py-3 px-4 pr-12 focus:outline-none focus:border-luxury-rose text-sm font-light transition-all rounded-none"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full w-12 flex items-center justify-center bg-luxury-rose hover:bg-white text-white hover:text-luxury-dark transition-all duration-300"
                aria-label="Subscribe"
              >
                {subscribed ? <Check size={18} /> : <Send size={16} />}
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-green-400 mt-2.5 flex items-center gap-1.5 animate-fade-in">
                <Check size={12} /> Thank you! You've been subscribed.
              </p>
            )}
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light">
          <p>© {new Date().getFullYear()} Luxe Beauty Studio. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
