import React, { useState } from 'react';
import { blogPosts, blogCategories } from '../data/blogPosts';
import { ArrowLeft, Clock, User, Calendar, BookOpen } from 'lucide-react';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  // Filter posts
  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  const handlePostClick = (post) => {
    setActivePost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setActivePost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Basic paragraph formatter to handle custom markdown symbols in content
  const renderFormattedContent = (content) => {
    return content.split('\n\n').map((paragraph, idx) => {
      if (paragraph.startsWith('###')) {
        return (
          <h3 key={idx} className="font-serif text-xl text-luxury-dark font-semibold mt-8 mb-4">
            {paragraph.replace('###', '').trim()}
          </h3>
        );
      }
      if (paragraph.startsWith('*')) {
        return (
          <ul key={idx} className="list-disc pl-5 space-y-2.5 my-4 text-xs md:text-sm text-gray-600 font-light">
            {paragraph.split('\n').map((bullet, bIdx) => (
              <li key={bIdx}>
                {bullet.replace('*', '').replace(/\*\*(.*?)\*\*/g, '$1').trim()}
              </li>
            ))}
          </ul>
        );
      }
      if (paragraph.match(/^\d\./)) {
        return (
          <ol key={idx} className="list-decimal pl-5 space-y-2.5 my-4 text-xs md:text-sm text-gray-600 font-light">
            {paragraph.split('\n').map((item, iIdx) => (
              <li key={iIdx}>
                {item.replace(/^\d\.\s\*\*(.*?)\*\*/, '$1').replace(/\*\*/g, '').trim()}
              </li>
            ))}
          </ol>
        );
      }
      return (
        <p key={idx} className="text-xs md:text-sm text-gray-500 font-light leading-relaxed mb-4">
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="animate-fade-in py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {activePost ? (
          /* ========================================================
             DETAIL ARTICLE VIEW
             ======================================================== */
          <article className="max-w-3xl mx-auto">
            {/* Back Button */}
            <button 
              onClick={handleBackToList}
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B76E79] hover:text-luxury-dark transition-colors font-semibold mb-8"
            >
              <ArrowLeft size={14} /> Back to Articles
            </button>

            {/* Title & Metadata */}
            <div className="mb-8">
              <span className="text-xs uppercase tracking-wider text-luxury-rose font-semibold block mb-3">
                {activePost.category}
              </span>
              <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark font-medium leading-tight mb-5">
                {activePost.title}
              </h1>
              
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 font-light border-y border-gray-100 py-3.5 mt-4">
                <span className="flex items-center gap-1.5"><User size={14} className="text-[#C5A880]" /> By {activePost.author}</span>
                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[#C5A880]" /> {activePost.date}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#C5A880]" /> {activePost.readTime}</span>
              </div>
            </div>

            {/* Header Image */}
            <div className="aspect-[16/9] bg-gray-100 mb-10 overflow-hidden shadow-md">
              <img 
                src={activePost.image} 
                alt={activePost.title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Rich Content Area */}
            <div className="prose max-w-none text-gray-600 font-light">
              {renderFormattedContent(activePost.content)}
            </div>

            {/* Quick booking footer banner */}
            <div className="border-t border-[#C5A880]/15 pt-8 mt-12 text-center">
              <BookOpen size={24} className="text-luxury-rose mx-auto mb-3" />
              <p className="font-serif text-lg text-luxury-dark font-medium mb-4">Interested in experiencing these treatments?</p>
              <button 
                onClick={() => {
                  const event = new CustomEvent('open-booking-modal');
                  window.dispatchEvent(event);
                }}
                className="bg-luxury-dark hover:bg-luxury-rose text-white text-xs uppercase tracking-widest py-3 px-8 transition-colors font-semibold"
              >
                Schedule A Consultation
              </button>
            </div>
          </article>

        ) : (
          /* ========================================================
             BLOG ARTICLES LIST VIEW
             ======================================================== */
          <>
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[0.2em] text-[#B76E79] font-semibold">Luxe Editorial</span>
              <h1 className="font-serif text-3xl md:text-5xl text-luxury-dark tracking-wide font-medium mt-2">
                Beauty, Hair &amp; Skincare Journal
              </h1>
              <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-4" />
              <p className="text-sm text-gray-500 font-light mt-4">
                Explore makeup trends, wedding preparation schedules, skincare ingredient guides, and hair color secrets from our specialists.
              </p>
            </div>

            {/* Categories filter */}
            <div className="flex flex-wrap gap-2.5 justify-center mb-16">
              {blogCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300 font-medium ${
                    selectedCategory === cat
                      ? 'bg-luxury-dark text-[#C5A880]'
                      : 'bg-white text-luxury-dark border border-gray-200 hover:border-luxury-rose hover:text-luxury-rose'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {filteredPosts.map((post) => (
                <div 
                  key={post.id} 
                  className="bg-white border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                      />
                    </div>
                    
                    <div className="p-8">
                      <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-[#B76E79] font-semibold mb-3">
                        <span>{post.category}</span>
                        <span className="text-gray-400 font-light font-mono">{post.date}</span>
                      </div>
                      
                      <h3 
                        onClick={() => handlePostClick(post)}
                        className="font-serif text-lg md:text-xl text-luxury-dark font-medium mb-3 hover:text-luxury-rose cursor-pointer transition-colors leading-tight"
                      >
                        {post.title}
                      </h3>
                      
                      <p className="text-xs md:text-sm text-gray-500 font-light leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-8 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center">
                    <span className="text-xs text-gray-400 font-light flex items-center gap-1">
                      <Clock size={12} /> {post.readTime}
                    </span>
                    <button
                      onClick={() => handlePostClick(post)}
                      className="text-xs uppercase tracking-widest font-semibold text-luxury-dark hover:text-luxury-rose transition-colors"
                    >
                      Read Full Article
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
