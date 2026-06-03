import React, { useState, useEffect } from 'react';
import { MessageCircle, Calendar, MessageSquare, X } from 'lucide-react';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);

    // Show tooltip after 5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 6000);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      clearTimeout(timer);
    };
  }, []);

  const triggerBooking = () => {
    const event = new CustomEvent('open-booking-modal');
    window.dispatchEvent(event);
  };

  const openWhatsApp = () => {
    // Custom phone number and prefilled message
    const phoneNumber = "15557895893";
    const text = encodeURIComponent("Hello Luxe Beauty Studio! I would like to inquire about booking a luxury styling/bridal makeup session.");
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4 items-end">
      
      {/* WhatsApp Chat Floating Tooltip */}
      {showTooltip && (
        <div className="bg-white text-luxury-dark border border-[#C5A880]/30 shadow-xl p-3.5 max-w-[240px] text-xs leading-relaxed animate-fade-in-up relative rounded-none flex items-start gap-2.5">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute top-1 right-1 text-gray-400 hover:text-luxury-rose"
          >
            <X size={12} />
          </button>
          <MessageSquare className="text-luxury-rose shrink-0 mt-0.5" size={16} />
          <div>
            <p className="font-semibold text-[11px] text-[#B76E79] uppercase tracking-wider mb-0.5">Luxe Stylist</p>
            <p className="text-gray-500 font-light">Hello! Ready to shine? Chat with us directly for custom appointments.</p>
          </div>
        </div>
      )}

      <div className="flex space-x-3 items-center">
        {/* WhatsApp Button */}
        <button
          onClick={openWhatsApp}
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center relative group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={22} className="fill-current" />
          <span className="absolute right-14 bg-luxury-dark text-white text-[10px] uppercase tracking-widest px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </button>

        {/* Floating Book Now Button - visible on scroll */}
        {isVisible && (
          <button
            onClick={triggerBooking}
            className="bg-luxury-rose hover:bg-luxury-dark text-white py-3.5 px-6 shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-transparent hover:border-luxury-rose animate-fade-in uppercase text-xs tracking-widest font-semibold"
          >
            <Calendar size={15} />
            <span>Book Now</span>
          </button>
        )}
      </div>

    </div>
  );
}
