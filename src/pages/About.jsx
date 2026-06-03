import React from 'react';
import { team, brandValues } from '../data/team';
import { Sparkles, Award, ShieldAlert, Cpu } from 'lucide-react';
import salonShot from '../assets/spa_therapy.png';

export default function About() {
  const handleBookingClick = () => {
    const event = new CustomEvent('open-booking-modal');
    window.dispatchEvent(event);
  };

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Our Story</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            About Luxe Beauty Studio
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
        </div>

        {/* Narrative / History Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium leading-tight">
              Crafting Radiance &amp; Rejuvenation Since 2018
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold" />
            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
              Founded on the belief that beauty is an expression of self-care, Luxe Beauty Studio has evolved into a premier sanctuary for luxury salon, makeup, skincare, and therapeutic spa experiences. We blend classical European aesthetic philosophies with advanced dermal science and modern artistry.
            </p>
            <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed">
              Our team consists of internationally trained stylists, makeup designers, and licensed clinical aestheticians who share a unified vision: to design personalized, premium experiences that celebrate and refine your unique allure.
            </p>
            <div className="pt-4">
              <blockquote className="border-l-2 border-[#B76E79] pl-4 italic text-sm text-gray-600 font-light">
                "Beauty begins the moment you decide to shine. We are simply the curators of that glow."
                <span className="block text-xs uppercase tracking-widest text-[#B76E79] font-semibold mt-2">— Luxe Founders</span>
              </blockquote>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <img 
                src={salonShot} 
                alt="Luxury salon room" 
                className="w-full object-cover shadow-2xl border border-white/50 aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-luxury-rose text-white py-6 px-8 shadow-xl hidden sm:block">
                <span className="font-serif text-3xl font-bold block text-gold-gradient">8+</span>
                <span className="text-[10px] uppercase tracking-widest font-semibold">Years of Luxury Artistry</span>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy / Brand Values Grid */}
        <div className="bg-[#FFF0F2]/45 py-16 px-6 md:px-12 mb-24 border-y border-[#C5A880]/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Our Principles</span>
            <h3 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium mt-1">
              The Luxe Standards of Excellence
            </h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {brandValues.map((v, idx) => (
              <div key={idx} className="bg-white p-6 shadow-sm border border-gray-100 hover:border-luxury-rose/30 transition-all duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="text-luxury-rose" size={16} />
                  <h4 className="font-serif text-md font-semibold text-luxury-dark">{v.title}</h4>
                </div>
                <p className="text-xs text-gray-500 font-light leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Luxe Team</span>
            <h3 className="font-serif text-3xl md:text-4xl text-luxury-dark font-medium mt-1">
              Meet Our Beauty Experts
            </h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.id} className="group bg-white border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300">
                <div className="overflow-hidden aspect-[3/4] bg-gray-100 relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                  />
                  {/* Experience Badge overlay */}
                  <div className="absolute top-3 left-3 bg-luxury-dark/75 backdrop-blur-sm text-white text-[9px] uppercase tracking-widest py-1 px-2.5 font-medium">
                    {member.experience}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-lg text-luxury-dark font-medium mb-1">
                      {member.name}
                    </h4>
                    <span className="text-xs text-luxury-rose uppercase tracking-wider font-semibold block mb-3">
                      {member.role}
                    </span>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-50 mt-4 text-[10px] uppercase tracking-wider text-gray-400">
                    <span className="text-[#C5A880] font-semibold">Specialty: </span>
                    {member.specialization}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Book Banner */}
        <div className="mt-24 text-center">
          <p className="text-sm uppercase tracking-widest text-[#B76E79] font-medium mb-3">Begin Your Experience</p>
          <button 
            onClick={handleBookingClick}
            className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-4 px-10 transition-all font-semibold shadow-lg"
          >
            Book A Session With An Expert
          </button>
        </div>

      </div>
    </div>
  );
}
