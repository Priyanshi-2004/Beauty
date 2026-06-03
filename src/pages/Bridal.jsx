import React from 'react';
import bridalMain from '../assets/bridal_makeup.png';
import { Sparkles, Heart, Crown, Calendar, Camera } from 'lucide-react';

export default function Bridal() {
  const handleBookingClick = () => {
    const event = new CustomEvent('open-booking-modal', {
      detail: { serviceName: 'Bridal Makeup' }
    });
    window.dispatchEvent(event);
  };

  const lookStyles = [
    {
      title: "Traditional Bridal Glamour",
      desc: "Rich, culturally resonant palettes customized for traditional attire. Emphasizes bold liners, classic warm gold/crimson tones, and jewelry-setting styling.",
      image: bridalMain
    },
    {
      title: "Modern Soft-Glow Bridal",
      desc: "Minimalist, dewy glass-skin aesthetics designed to feel like second skin. Incorporates monochromatic blush tones, hydrated rose gold lips, and delicate highlights.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Destination Wedding Artistry",
      desc: "Humidity-resistant, transfer-proof formulations tailored for outdoor, beach, or mountain weddings. Includes premium setting matrices for day-to-night longevity.",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold">Bridal Studio</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            The Luxe Bridal Experience
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 font-light mt-4">
            Where your dream wedding aesthetic becomes reality. We curate timeless, high-definition bridal styling tailored to highlight your authentic beauty.
          </p>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#B76E79] font-semibold flex items-center gap-1.5">
              <Crown size={14} /> Royal Bridal Care
            </span>
            <h2 className="font-serif text-2xl md:text-4xl text-luxury-dark font-medium leading-tight">
              Crafting Flawless Looks For Your Special Day
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold" />
            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
              Every bride deserves to feel radiant, confident, and beautiful. Our master bridal artist, **Zara Croft**, conducts detailed style trials and skin texture assessments weeks before your wedding to customize the optimal HD or Airbrush makeup formula.
            </p>
            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
              We manage everything from structural veil and dupatta draping to hair jewelry anchoring and body-polishing shimmer, allowing you to relax in our private bridal suite while we curate your perfect look.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-luxury-dark font-medium">
                <Sparkles size={16} className="text-[#C5A880]" />
                <span>HD Airbrush Styling</span>
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-luxury-dark font-medium">
                <Camera size={16} className="text-[#C5A880]" />
                <span>Photo-Optimized Glow</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative group">
              <img 
                src={bridalMain} 
                alt="Luxury Bride Portrait" 
                className="w-full object-cover shadow-2xl border border-white/60 aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-[#B76E79]/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          </div>
        </div>

        {/* Looks Showcase Grid */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Bridal Portfolios</span>
            <h3 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium mt-1">
              Signature Bridal Looks
            </h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lookStyles.map((look, i) => (
              <div key={i} className="bg-[#FAFAF9]/60 border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img 
                      src={look.image} 
                      alt={look.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="font-serif text-lg text-luxury-dark font-medium mb-3">
                      {look.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                      {look.desc}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-gray-50/50 mt-4">
                  <button 
                    onClick={handleBookingClick}
                    className="text-xs uppercase tracking-widest text-[#B76E79] hover:text-luxury-dark transition-colors font-semibold flex items-center gap-1.5"
                  >
                    <span>Reserve Look Consultation</span>
                    <Calendar size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Card Details */}
        <div className="bg-[#FFF0F2]/40 border border-[#C5A880]/15 p-8 md:p-12 text-center max-w-4xl mx-auto rounded-sm">
          <Heart className="text-luxury-rose mx-auto mb-4" size={24} />
          <h3 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium mb-4">
            Ready to Begin Your Bridal Journey?
          </h3>
          <p className="text-sm text-gray-500 font-light max-w-xl mx-auto mb-8 leading-relaxed">
            All bridal packages include a complimentary 30-minute skin prep consultation and mood board styling. Secure your wedding date today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={handleBookingClick}
              className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3.5 px-8 transition-colors font-semibold shadow-md"
            >
              Book Bridal Makeup
            </button>
            <a 
              href="https://wa.me/15557895893?text=Hi!%20I%20am%20interested%20in%20custom%20bridal%20makeup%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-luxury-dark text-luxury-dark hover:bg-luxury-dark hover:text-white py-3.5 px-8 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2"
            >
              Chat Bridal Specialist
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
