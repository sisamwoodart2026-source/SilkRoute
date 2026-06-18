import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data";
import { X, ZoomIn, ChevronLeft, ChevronRight, Image } from "lucide-react";

export function FoodGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    "All",
    "Breakfast",
    "Lunch",
    "Dinner",
    "Corporate Catering",
    "Special Events",
    "Chef Specials"
  ];

  const filteredItems = selectedCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxIndex === null) return;
    
    let nextIdx = direction === "next" ? lightboxIndex + 1 : lightboxIndex - 1;
    
    if (nextIdx >= GALLERY_ITEMS.length) {
      nextIdx = 0; // wrap around
    } else if (nextIdx < 0) {
      nextIdx = GALLERY_ITEMS.length - 1; // wrap around
    }
    
    setLightboxIndex(nextIdx);
  };

  return (
    <section id="gallery" className="relative py-24 bg-[#111111]/95 text-center">
      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            VISUAL HARMONY
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
            Our Food <span className="not-italic font-space font-bold gold-gradient-text">Gallery</span>
          </h3>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto opacity-60 mb-6" />
          <p className="font-sans font-light text-[#F8F6F0]/70 text-sm sm:text-base leading-relaxed">
            Feast with your eyes. Catch a glimpse of our pristine culinary presentations, fresh subscription plates, and high-concept boardroom installations.
          </p>
        </div>

        {/* Filters Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-4.5 py-2 font-space text-[11px] font-semibold tracking-wider rounded transition-all duration-300 uppercase cursor-pointer border ${
                  isActive
                    ? "bg-[#D4AF37] border-[#D4AF37] text-[#111111] shadow-lg shadow-gold-500/10"
                    : "border-gold-400/5 bg-[#1C1C1C]/40 hover:border-gold-400/25 text-[#F8F6F0]/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item.id)}
              className="group relative h-[280px] rounded-lg overflow-hidden border border-gold-400/5 bg-[#1C1C1C] cursor-pointer shadow-xl transition-all duration-300 hover:border-gold-400/20"
            >
              {/* Photo */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-[1.07] filter brightness-[0.7] group-hover:brightness-50"
                referrerPolicy="no-referrer"
              />

              {/* Hover overlay details */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-350 bg-gradient-to-t from-black/90 to-transparent text-left">
                <span className="p-1 px-2 rounded bg-gold-400 text-[#111111] font-space text-[8px] font-bold uppercase tracking-wider w-max mb-2.5">
                  {item.category}
                </span>
                
                <h4 className="font-space font-bold text-sm text-[#FAF6E6] mb-1">
                  {item.title}
                </h4>
                
                <p className="font-sans text-[11px] text-[#F8F6F0]/70 line-clamp-2">
                  {item.description}
                </p>
                
                <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-gold-400/10 border border-gold-400/35 flex items-center justify-center text-[#D4AF37]">
                  <ZoomIn className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in text-left">
            {/* Close touch trigger behind */}
            <div className="absolute inset-0" onClick={closeLightbox} />

            {/* Lightbox container */}
            <div className="relative max-w-4xl w-full bg-[#1C1C1C] border border-gold-400/10 rounded-xl overflow-hidden shadow-2xl z-20 animate-slide-in">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-30 h-10 w-10 text-[#F8F6F0]/60 hover:text-white bg-black/30 backdrop-blur-md rounded-full border border-white/5 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Photo Display */}
                <div className="md:col-span-8 relative aspect-video md:aspect-auto md:h-[500px] bg-black flex items-center justify-center">
                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Left arrow controls */}
                  <button
                    onClick={() => navigateLightbox("prev")}
                    className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 border border-white/5 text-white flex items-center justify-center hover:bg-black/60 transition-colors z-10 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {/* Right arrow controls */}
                  <button
                    onClick={() => navigateLightbox("next")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 border border-white/5 text-white flex items-center justify-center hover:bg-black/60 transition-colors z-10 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Photo details pane (Right section) */}
                <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#1C1C1C]">
                  <div>
                    <span className="px-2.5 py-1 rounded bg-gold-400/10 border border-gold-400/25 text-[#D4AF37] font-space text-[9px] font-semibold tracking-widest uppercase block w-max mb-4">
                      {GALLERY_ITEMS[lightboxIndex].category}
                    </span>
                    
                    <h4 className="font-space font-bold text-xl text-[#FAF6E6] mb-3 leading-tight">
                      {GALLERY_ITEMS[lightboxIndex].title}
                    </h4>
                    
                    <div className="w-8 h-[1px] bg-gold-400 opacity-40 mb-4" />

                    <p className="font-sans font-light text-xs sm:text-sm text-[#F8F6F0]/70 leading-relaxed">
                      {GALLERY_ITEMS[lightboxIndex].description}
                    </p>
                  </div>

                  <div className="border-t border-gold-400/5 pt-4 mt-8 flex items-center justify-between">
                    <span className="font-sans text-[10px] text-[#F8F6F0]/30 uppercase tracking-wider flex items-center gap-1.5">
                      <Image className="h-3.5 w-3.5" />
                      Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                    </span>

                    {/* Pre-filled order button fallbacks */}
                    <a
                      href={`https://wa.me/919270434070?text=Hi%20Silk%20Route%20Diner,%20I%20saw%20your%20gorgeous%20gallery%20photo%20for%20"${encodeURIComponent(GALLERY_ITEMS[lightboxIndex].title)}"%20and%20would%20love%20to%20place%2520an%2520order.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 bg-[#D4AF37] hover:bg-[#BCA02B] text-[#111111] font-space font-bold text-[10px] rounded transition-colors"
                    >
                      Order Similar
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
