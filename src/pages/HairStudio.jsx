import React from 'react';
import hairMain from '../assets/hair_styling.png';
import { Sparkles, Scissors, Heart, CheckCircle2 } from 'lucide-react';

export default function HairStudio() {
  const handleBooking = (serviceName) => {
    const event = new CustomEvent('open-booking-modal', {
      detail: { serviceName }
    });
    window.dispatchEvent(event);
  };

  const hairServices = [
    {
      name: "Precision Hair Styling",
      price: "$75",
      desc: "From editorial wave styling and structured blowouts to precision classic cuts that harmonize with your facial structure.",
      time: "45 mins"
    },
    {
      name: "Luxury Balayage & Color",
      price: "$160",
      desc: "Bespoke multi-dimensional highlights, color correction, and ammonia-free global tints that preserve cuticle integrity.",
      time: "150 mins"
    },
    {
      name: "Restorative Hair Spa",
      price: "$90",
      desc: "Deep steam treatment using organic lipid, ceramide, and keratin matrices to restore absolute softness and density.",
      time: "60 mins"
    }
  ];

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold">Signature Studio</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            The Luxe Hair Studio
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 font-light mt-4">
            Step into our artistic hair lounge. Guided by elite hair coloring architects, we transform hair into custom-tailored, radiant crowns.
          </p>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5">
            <div className="relative">
              <img 
                src={hairMain} 
                alt="Hair Styling & Coloring" 
                className="w-full object-cover shadow-2xl border border-white/50 aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-[#C5A880]/15 pointer-events-none" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#B76E79] font-semibold flex items-center gap-1.5">
              <Scissors size={14} /> Redefining Hair Architecture
            </span>
            <h2 className="font-serif text-2xl md:text-4xl text-luxury-dark font-medium leading-tight">
              Marcus Vance &amp; Artistic Color Designers
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold" />
            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
              We believe your hair is a personal statement of elegance. Under the direction of **Marcus Vance**, our senior stylist who has worked backstage at international couture shows, we create signatures that reflect modern elegance.
            </p>
            
            <div className="space-y-3.5 pt-4 text-sm text-gray-600 font-light">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                <span>**Ammonia-Free Organic Pigments**: Keeps your hair strands strong, shiny, and hydrated.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                <span>**Pre-service Strand Diagnostic**: Free elastic and porosity testing prior to major bleach services.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#C5A880] shrink-0 mt-0.5" />
                <span>**Steam Hydration Trays**: Uses ultra-fine steam micro-mist to infuse active spa serums deeper into hair fibers.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specialized Hair Services List */}
        <div className="bg-[#FFF0F2]/30 py-16 px-6 md:px-12 rounded-sm border border-[#C5A880]/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Specialized Treatments</span>
            <h3 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium mt-1">
              Hair Lounge Menu
            </h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hairServices.map((service, i) => (
              <div key={i} className="bg-white p-8 border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex justify-between items-baseline mb-4">
                    <h4 className="font-serif text-lg font-semibold text-luxury-dark">
                      {service.name}
                    </h4>
                    <span className="text-[#B76E79] font-bold text-lg font-serif">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">Duration: {service.time}</p>
                  <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <button
                  onClick={() => handleBooking(service.name)}
                  className="mt-8 bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3 text-center transition-colors font-semibold"
                >
                  Book Service
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
