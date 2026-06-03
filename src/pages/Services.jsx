import React, { useState } from 'react';
import { services } from '../data/services';
import SearchBar from '../components/SearchBar';
import { Sparkles, Clock, DollarSign, CalendarRange, Scissors, Smile, Hand, Heart, Eye } from 'lucide-react';

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Makeup', 'Hair', 'Skincare', 'Nails', 'Spa'];

  // Match icon based on service category
  const getServiceIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'makeup':
        return <Eye className="text-luxury-rose" size={22} />;
      case 'hair':
        return <Scissors className="text-luxury-rose" size={22} />;
      case 'skincare':
        return <Smile className="text-luxury-rose" size={22} />;
      case 'nails':
        return <Hand className="text-luxury-rose" size={22} />;
      case 'spa':
        return <Heart className="text-luxury-rose" size={22} />;
      default:
        return <Sparkles className="text-luxury-rose" size={22} />;
    }
  };

  // Filter logic
  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleServiceBook = (serviceName) => {
    const event = new CustomEvent('open-booking-modal', {
      detail: { serviceName }
    });
    window.dispatchEvent(event);
  };

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Our Offerings</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            Salon &amp; Spa Treatments
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 font-light mt-4">
            Discover our curated menu of luxury treatments, designed to nurture your skin, revitalize your hair, and refresh your spirit.
          </p>
        </div>

        {/* Live Search and Filters */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          totalCount={filteredServices.length}
        />

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredServices.map((service) => (
              <div 
                key={service.id} 
                className="bg-white border border-gray-100 p-8 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-luxury-rose/30 transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-luxury-rose-soft p-3">
                      {getServiceIcon(service.category)}
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-serif font-bold text-luxury-dark">
                        {service.price}
                      </span>
                      <span className="block text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                        Starting from
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-lg md:text-xl text-luxury-dark font-medium mb-3 group-hover:text-luxury-rose transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#B76E79] uppercase tracking-wider font-semibold mb-3">
                    {service.category}
                  </p>
                  <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="border-t border-gray-50 pt-5 flex justify-between items-center mt-6">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-light">
                    <Clock size={14} className="text-luxury-rose" />
                    <span>{service.duration}</span>
                  </div>
                  <button
                    onClick={() => handleServiceBook(service.name)}
                    className="text-xs uppercase tracking-widest font-semibold text-luxury-dark hover:text-luxury-rose transition-colors flex items-center gap-1.5"
                  >
                    <span>Reserve</span>
                    <CalendarRange size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 font-light text-sm">No services found matching your search criteria. Try resetting the filters.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 bg-luxury-dark text-white text-xs uppercase tracking-widest py-2.5 px-6 font-semibold transition-colors hover:bg-luxury-rose"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
