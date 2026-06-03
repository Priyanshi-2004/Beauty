import React, { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import heroImage from '../assets/hero_model.png';
import bridalImage from '../assets/bridal_makeup.png';
import hairImage from '../assets/hair_styling.png';
import spaImage from '../assets/spa_therapy.png';
import nailsImage from '../assets/nail_art.png';
import skinBefore from '../assets/skin_before.png';
import skinAfter from '../assets/skin_after.png';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Makeup', 'Hair', 'Bridal', 'Nails', 'Spa'];

  const galleryItems = [
    { id: 1, title: 'HD Editorial Makeup', category: 'Makeup', image: heroImage },
    { id: 2, title: 'Royal Gold Bridal Look', category: 'Bridal', image: bridalImage },
    { id: 3, title: 'Rose-Gold Balayage Coloring', category: 'Hair', image: hairImage },
    { id: 4, title: 'Aromatherapy Hot Stone Spa', category: 'Spa', image: spaImage },
    { id: 5, title: 'Custom Chrome Nail Art', category: 'Nails', image: nailsImage },
    { id: 6, title: 'Glass Skin Rejuvenation', category: 'Spa', image: skinAfter },
    { id: 7, title: 'Red-Carpet Glamour Makeup', category: 'Makeup', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600' },
    { id: 8, title: 'Classic Waves Blowout', category: 'Hair', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600' },
    { id: 9, title: 'Destination Bridal Veil Setting', category: 'Bridal', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600' },
    { id: 10, title: 'Minimalist Nude Gel Mani', category: 'Nails', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600' },
    { id: 11, title: 'Organic Hydrating Skin Glow', category: 'Spa', image: skinBefore },
    { id: 12, title: 'Bridal Trial Makeup Session', category: 'Bridal', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600' }
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold">Visual Portfolio</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            Luxe Beauty Gallery
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 font-light mt-4">
            A curated showcase of our cosmetic transformations, bridal couture styling, precision cuts, and aesthetic nail design.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`text-xs uppercase tracking-widest px-6 py-3 transition-all duration-300 font-medium ${
                activeFilter === filter
                  ? 'bg-luxury-dark text-[#C5A880] border border-luxury-dark'
                  : 'bg-white text-luxury-dark border border-gray-200 hover:border-luxury-rose hover:text-luxury-rose'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="relative group overflow-hidden border border-gray-100 shadow-sm aspect-square bg-[#FAFAF9]"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Luxury hover glass layer */}
              <div className="absolute inset-0 bg-luxury-dark/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6">
                <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold mb-2">
                  {item.category}
                </span>
                <h3 className="font-serif text-md font-medium text-center tracking-wide mb-4">
                  {item.title}
                </h3>
                <div className="w-6 h-[1px] bg-white/40 mb-4" />
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-gray-300">
                  <Eye size={12} className="text-luxury-rose" />
                  <span>Enlarge Work</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instaworthy Tagline */}
        <div className="mt-20 text-center flex flex-col items-center justify-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#B76E79] font-semibold flex items-center gap-1.5 mb-2">
            <Sparkles size={12} /> Share Your Luxe Story
          </p>
          <p className="text-sm text-gray-500 font-light max-w-sm leading-relaxed">
            Tag us with <span className="font-semibold text-luxury-dark">#LuxeBeautyStudio</span> on Instagram to feature your gorgeous salon transformation in our visual log.
          </p>
        </div>

      </div>
    </div>
  );
}
