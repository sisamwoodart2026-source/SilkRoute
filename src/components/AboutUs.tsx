import React from "react";
import { Quote } from "lucide-react";

export function AboutUs() {
  return (
    <section id="about" className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Overlapping Luxury Images Layout (Left Column) */}
          <div className="lg:col-span-5 relative h-[450px] sm:h-[500px]">
            {/* Background Accent Grid */}
            <div className="absolute inset-4 border border-gold-400/20 translate-x-4 translate-y-4 rounded-xl z-0" />
            
            {/* Primary Elite Image */}
            <div className="absolute top-0 left-0 w-[85%] h-[80%] rounded-xl overflow-hidden glass-panel border border-[#D4AF37]/30 shadow-2xl z-10 group">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600"
                alt="Chef preparing fine gourmet meals"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Secondary Overlapping Image */}
            <div className="absolute bottom-0 right-0 w-[60%] h-[55%] rounded-xl overflow-hidden shadow-2xl z-20 border border-[#D4AF37]/20 group">
              <img
                src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400"
                alt="Elite corporate buffet event layout"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Float badge */}
            <div className="absolute bottom-1/4 left-4 z-30 bg-[#2D2D2D]/90 backdrop-blur-md px-4 py-3 rounded-lg border border-[#D4AF37]/20 flex items-center gap-2 shadow-lg">
              <span className="font-space text-2xl font-bold text-[#D4AF37]">9+</span>
              <span className="font-sans text-[10px] uppercase text-[#F8F6F0]/80 tracking-wider font-semibold leading-none">Years Of Culinary<br />Excellence</span>
            </div>
          </div>

          {/* Core Story Narrative (Right Column) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              OUR HERITAGE & VISION
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
              Welcome to <span className="not-italic font-space font-bold gold-gradient-text">Silk Route Diner</span>
            </h3>
            
            <div className="w-12 h-[2px] bg-gradient-to-r from-gold-400 to-transparent mb-6" />

            <p className="font-sans font-light text-[#F8F6F0]/80 text-base md:text-lg leading-relaxed mb-6">
              Silk Route Diner is a premium dining and catering service based in Hinjewadi Phase 3, Pune. We serve freshly prepared breakfast, lunch, dinner and customized catering solutions for families, professionals, offices and corporate clients.
            </p>

            <p className="font-sans font-light text-[#F8F6F0]/70 text-sm md:text-base leading-relaxed mb-8">
              Our commitment to quality ingredients, exceptional taste and reliable service makes us a trusted food partner for every occasion. Every dish is curated as an experience, paying homage to the ancient routes of spice, flavor, and connection. Under the meticulous stewardship of Vivek, we elevate the standard of hospitality throughout Pune's tech hubs.
            </p>

            {/* Premium Quote Callout */}
            <blockquote className="glass-panel p-6 rounded-lg border-l-2 border-l-gold-400 border-gold-400/10 italic text-[#F8F6F0]/90 font-light flex items-start gap-4">
              <Quote className="h-6 w-6 text-gold-400/60 shrink-0 mt-1" />
              <div>
                <p className="text-sm sm:text-base">
                  "At Silk Route Diner, we believe culinary craftsmanship is more than a service. It is a promise of visual hygiene, profound taste, warmth, and reliable integrity."
                </p>
                <cite className="block not-italic text-gold-400 font-space text-xs tracking-widest uppercase mt-3 font-semibold">
                  - VIVEK, Founder & Director
                </cite>
              </div>
            </blockquote>
          </div>

        </div>
      </div>
    </section>
  );
}
