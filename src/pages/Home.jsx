import React from 'react';
import { Award, Sparkles, Shield, Heart, Zap, RefreshCw, Star, ArrowRight, Instagram } from 'lucide-react';
import BeforeAfter from '../components/BeforeAfter';
import heroImage from '../assets/hero_model.png';
import beforeImage from '../assets/skin_before.png';
import afterImage from '../assets/skin_after.png';
import bridalImage from '../assets/bridal_makeup.png';
import hairImage from '../assets/hair_styling.png';
import spaImage from '../assets/spa_therapy.png';
import nailsImage from '../assets/nail_art.png';

export default function Home({ setCurrentPage }) {
  
  const handleBookingClick = () => {
    const event = new CustomEvent('open-booking-modal');
    window.dispatchEvent(event);
  };

  const features = [
    { icon: <Award className="text-luxury-rose" size={24} />, title: "Certified Beauty Experts", desc: "Internationally certified hair designers and skincare therapists." },
    { icon: <Sparkles className="text-luxury-rose" size={24} />, title: "Premium Products", desc: "Using exclusive cruelty-free, high-end organic luxury formulas." },
    { icon: <Shield className="text-luxury-rose" size={24} />, title: "Hygienic Environment", desc: "Medical-grade sterilization for all tools and treatment rooms." },
    { icon: <Heart className="text-luxury-rose" size={24} />, title: "Personalized Consultation", desc: "Custom treatments aligned with your specific skin and hair goals." },
    { icon: <Zap className="text-luxury-rose" size={24} />, title: "Modern Equipment", desc: "Advanced aesthetic wellness technologies for superior results." },
    { icon: <RefreshCw className="text-luxury-rose" size={24} />, title: "Affordable Packages", desc: "Tiered pricing selections designed to fit any self-care routine." }
  ];

  const testimonials = [
    {
      name: "Sophia Lorenz",
      role: "Bridal Client",
      quote: "Zara Croft created the most breathtaking HD look for my wedding day. The makeup lasted all night and looked flawless in every photograph!",
      stars: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Victoria Sterling",
      role: "Regular Member",
      quote: "Marcus Vance is a genius. The rose-gold balayage color he created is spectacular, and the hair spa treatment restored my hair's natural shine.",
      stars: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Alessandra Rossi",
      role: "Spa Enthusiast",
      quote: "The Hot Stone Spa Therapy is a spiritual experience. The atmosphere, the scent, and Elena's techniques melt all stress away.",
      stars: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
    }
  ];

  const instagramPosts = [
    { id: 1, image: bridalImage, likes: "1.2k" },
    { id: 2, image: hairImage, likes: "892" },
    { id: 3, image: spaImage, likes: "2.1k" },
    { id: 4, image: nailsImage, likes: "765" },
    { id: 5, image: heroImage, likes: "3.4k" },
    { id: 6, image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=300", likes: "1.5k" }
  ];

  return (
    <div className="animate-fade-in">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[85vh] min-h-[500px] overflow-hidden flex items-center bg-black">
        {/* Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury beauty salon model" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-left">
            <span className="inline-block text-xs md:text-sm uppercase tracking-[0.3em] text-[#C5A880] font-semibold mb-4 animate-fade-in-up">
              Welcome to Luxe Beauty Studio
            </span>
            <h1 className="font-serif text-3xl md:text-6xl text-white tracking-wide leading-tight mb-6 uppercase animate-fade-in-up">
              Beauty begins the moment you decide to <span className="text-gold-gradient font-bold italic">shine</span>.
            </h1>
            <p className="text-sm md:text-lg text-gray-300 font-light leading-relaxed mb-10 max-w-xl animate-fade-in-up">
              Luxury salon, makeup, skincare, and spa services designed to make you look and feel your best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleBookingClick}
                className="bg-luxury-rose hover:bg-white text-white hover:text-luxury-dark py-4 px-8 text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg"
              >
                Book Appointment
              </button>
              <button 
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border border-white/60 hover:border-white text-white hover:bg-white/10 py-4 px-8 text-xs uppercase tracking-widest font-semibold transition-all duration-300"
              >
                View Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Our Values</span>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-dark tracking-wide font-medium mt-1">
              Why Discerning Clients Choose Luxe
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 border border-gray-100 bg-[#FAFAF9]/50 hover:bg-white hover:border-[#FFF0F2] hover:shadow-xl transition-all duration-300 flex items-start gap-4">
                <div className="bg-[#FFF0F2] p-3 rounded-none shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg text-luxury-dark font-medium mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRIDAL TEASER */}
      <section className="py-20 bg-luxury-rose-soft/45 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <img 
                src={bridalImage} 
                alt="Luxe Bridal Makeup" 
                className="w-full object-cover shadow-2xl border border-white/50 aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold block">Bridal Specialties</span>
              <h2 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium uppercase">
                Bridal Beauty Beyond Compare
              </h2>
              <div className="w-16 h-[1.5px] bg-luxury-gold" />
              <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed">
                Your wedding day is a once-in-a-lifetime celebration. At Luxe Beauty Studio, we specialize in high-definition, airbrush bridal makeup, and custom veil settings to reflect your unique heritage and beauty.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 text-sm font-light text-gray-700">
                <div className="border-l-2 border-luxury-rose pl-3">
                  <span className="font-semibold block text-luxury-dark font-serif text-lg">Traditional Looks</span>
                  Rich, cultural, and timeless bridal color harmony.
                </div>
                <div className="border-l-2 border-luxury-rose pl-3">
                  <span className="font-semibold block text-luxury-dark font-serif text-lg">Modern &amp; Destination</span>
                  Deconstructive, lightweight, and glow-focused.
                </div>
              </div>
              <div className="pt-6">
                <button 
                  onClick={() => {
                    setCurrentPage('bridal');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3.5 px-8 font-semibold transition-all flex items-center gap-2"
                >
                  Explore Bridal Studio <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BEFORE & AFTER SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Transformations</span>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-dark tracking-wide font-medium mt-1">
              Real Treatments, Radiant Results
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          {/* Slider integration */}
          <BeforeAfter 
            beforeImage={beforeImage} 
            afterImage={afterImage} 
            title="Luxe Skin Dermal HydraGlow Facial"
            beforeLabel="Dull &amp; Dehydrated Skin"
            afterLabel="Rejuvenated Glass Glow"
          />
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 bg-luxury-dark text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A880] font-semibold">Client Love</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white tracking-wide font-medium mt-1 uppercase">
              Stories From Our Patrons
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="luxury-glass-dark p-8 flex flex-col justify-between">
                <div>
                  <div className="flex space-x-1 mb-5">
                    {[...Array(t.stars)].map((_, idx) => (
                      <Star key={idx} size={14} className="fill-current text-[#C5A880]" />
                    ))}
                  </div>
                  <p className="text-sm md:text-base font-light italic leading-relaxed text-gray-300 mb-8">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#C5A880]/30" />
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white">{t.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-rose font-medium">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM GALLERY SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold">Instagram Inspiration</span>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-dark tracking-wide font-medium mt-1">
              Follow Our Journey @LuxeBeautyStudio
            </h2>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          </div>

          {/* Instagram Post Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post) => (
              <div key={post.id} className="relative group overflow-hidden shadow-md aspect-square bg-gray-100">
                <img 
                  src={post.image} 
                  alt="Luxe Instagram post" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-luxury-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                  <Instagram size={20} className="mb-1 text-luxury-rose" />
                  <span className="text-xs tracking-wider font-semibold">{post.likes} likes</span>
                  <span className="text-[9px] uppercase tracking-widest mt-1 text-[#C5A880]">View Post</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. QUICK INLINE BOOKING CTA */}
      <section className="py-20 bg-luxury-rose-soft/30 border-t border-[#C5A880]/15">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold block mb-2">Exquisite Luxury Awaits</span>
          <h2 className="font-serif text-3xl md:text-5xl text-luxury-dark font-medium leading-tight mb-6">
            Ready to Experience the Luxe Touch?
          </h2>
          <p className="text-sm md:text-base text-gray-500 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve your customized salon, bridal, or therapeutic spa session in seconds. Walk-ins available, but online reservation secures your dedicated specialist.
          </p>
          <button 
            onClick={handleBookingClick}
            className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-4.5 px-10 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Schedule Your Consult
          </button>
        </div>
      </section>

    </div>
  );
}
