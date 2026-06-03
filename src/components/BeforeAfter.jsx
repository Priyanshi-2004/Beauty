import React, { useState, useRef, useEffect } from 'react';

export default function BeforeAfter({ beforeImage, afterImage, title = "Transformation Showcase", beforeLabel = "Before Treatment", afterLabel = "After Treatment" }) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      <h3 className="font-serif text-lg md:text-2xl text-luxury-dark tracking-wide font-medium mb-1">
        {title}
      </h3>
      <p className="text-xs uppercase tracking-widest text-[#B76E79] mb-6">
        Drag slider left or right to compare
      </p>

      <div 
        ref={containerRef}
        className="relative w-full max-w-2xl aspect-[4/3] rounded-sm overflow-hidden shadow-2xl border border-[#C5A880]/20 select-none cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER IMAGE (Bottom layer) */}
        <img 
          src={afterImage} 
          alt="After transformation"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute right-4 bottom-4 bg-luxury-dark/70 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 backdrop-blur-sm">
          {afterLabel}
        </div>

        {/* BEFORE IMAGE (Top layer, width controlled by sliderPosition) */}
        <div 
          className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={beforeImage} 
            alt="Before transformation"
            className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
          />
          <div className="absolute left-4 bottom-4 bg-luxury-rose/85 text-white text-[10px] uppercase tracking-widest px-2.5 py-1 backdrop-blur-sm">
            {beforeLabel}
          </div>
        </div>

        {/* SLIDER BAR / HANDLE */}
        <div 
          className="absolute inset-y-0 w-[2px] bg-white cursor-ew-resize pointer-events-none flex items-center justify-center shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Centered Circular handle */}
          <div className="w-10 h-10 rounded-full bg-white border-2 border-luxury-rose flex items-center justify-center shadow-xl select-none -translate-x-[1px]">
            <div className="flex space-x-1 items-center justify-center">
              <span className="text-luxury-rose font-bold text-xs">◀</span>
              <span className="text-luxury-rose font-bold text-xs">▶</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
