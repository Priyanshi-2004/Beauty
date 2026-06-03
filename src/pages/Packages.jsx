import React from 'react';
import { packages, packageComparison } from '../data/packages';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';

export default function Packages() {
  const handleBooking = (packageName) => {
    const event = new CustomEvent('open-booking-modal', {
      detail: { serviceName: packageName }
    });
    window.dispatchEvent(event);
  };

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-rose font-semibold">Tiered Care</span>
          <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
            Beauty &amp; Bridal Packages
          </h1>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 font-light mt-4">
            Indulge in our curated beauty sets, combining skin, hair, and cosmetic therapies into complete, high-value luxury sessions.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {packages.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`bg-white border flex flex-col justify-between p-8 relative transition-all duration-300 ${
                pkg.isPopular 
                  ? 'border-luxury-rose shadow-xl scale-100 lg:scale-[1.03] z-10' 
                  : 'border-gray-100 shadow-sm hover:shadow-lg hover:border-luxury-gold/50'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-luxury-rose text-white text-[9px] uppercase tracking-[0.2em] py-1.5 px-4 font-bold">
                  Client Favorite
                </div>
              )}

              <div>
                <div className="text-center mb-6">
                  <h3 className="font-serif text-lg md:text-xl text-luxury-dark font-medium mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl md:text-4xl font-serif font-bold text-luxury-dark">
                      ${pkg.price}
                    </span>
                    <span className="text-xs text-gray-400 font-light uppercase tracking-widest">
                      / session
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-3 font-light leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="w-full h-[1px] bg-gray-100 my-6" />

                <ul className="space-y-3.5 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-gray-600 font-light">
                      <Check className="text-luxury-rose shrink-0 mt-0.5" size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleBooking(pkg.name)}
                className={`w-full py-3.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                  pkg.isPopular 
                    ? 'bg-luxury-rose hover:bg-luxury-dark text-white' 
                    : 'bg-luxury-dark hover:bg-luxury-rose text-white'
                }`}
              >
                {pkg.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Matrix Table */}
        <div className="bg-white border border-gray-100 p-6 md:p-12 shadow-sm rounded-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Side-by-Side</span>
            <h3 className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium mt-1">
              Package Comparison
            </h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-3" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm font-light">
              <thead>
                <tr className="border-b border-[#C5A880]/30 text-[10px] uppercase tracking-wider text-[#B76E79]">
                  {packageComparison.headers.map((h, i) => (
                    <th key={i} className="py-4.5 px-4 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-600">
                {packageComparison.features.map((feat, i) => (
                  <tr key={i} className="hover:bg-[#FAFAF9]/50 transition-colors">
                    <td className="py-4.5 px-4 font-medium text-luxury-dark">
                      {feat.name}
                    </td>
                    <td className="py-4.5 px-4">
                      {feat.basic === true ? <Check size={16} className="text-luxury-rose" /> : feat.basic === false ? '—' : feat.basic}
                    </td>
                    <td className="py-4.5 px-4 font-medium">
                      {feat.premium === true ? <Check size={16} className="text-luxury-rose" /> : feat.premium === false ? '—' : feat.premium}
                    </td>
                    <td className="py-4.5 px-4">
                      {feat.luxury === true ? <Check size={16} className="text-luxury-rose" /> : feat.luxury === false ? '—' : feat.luxury}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
