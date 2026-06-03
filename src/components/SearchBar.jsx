import React from 'react';
import { Search, Sparkles } from 'lucide-react';

export default function SearchBar({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, categories, totalCount }) {
  return (
    <div className="w-full max-w-4xl mx-auto mb-10 px-4">
      {/* Search Input Box */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C5A880]" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for bridal makeup, hair coloring, facials..."
          className="w-full bg-white border border-[#C5A880]/30 py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-luxury-rose focus:ring-1 focus:ring-luxury-rose/30 transition-all font-light"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 justify-center mb-6">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300 font-medium ${
              selectedCategory === category
                ? 'bg-luxury-dark text-[#C5A880] border border-luxury-dark'
                : 'bg-white text-luxury-dark border border-gray-200 hover:border-luxury-rose hover:text-luxury-rose'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Services Count Summary */}
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-[#B76E79] flex items-center justify-center gap-1.5 font-medium">
          <Sparkles size={12} />
          Found {totalCount} Luxury {totalCount === 1 ? 'Service' : 'Services'}
        </p>
        <div className="w-8 h-[1px] bg-luxury-gold/30 mx-auto mt-2" />
      </div>
    </div>
  );
}
