import React from "react";
import { SilkRouteLogo } from "./SilkRouteLogo";
import { Sparkles, Calendar, Phone, MessageSquare } from "lucide-react";

interface HeroProps {
  onCateringClick: () => void;
}

export function Hero({ onCateringClick }: HeroProps) {
  const whatsappUrl = "https://wa.me/919270434070?text=Hi%20Silk%20Route%20Diner,%20I'd%20like%20to%20place%20an%20order%20for%20today's%20meals.";
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#111111]">
      {/* Background Image with Premium Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920"
          alt="Gourmet Food Presentation"
          className="w-full h-full object-cover scale-105 filter brightness-[0.25] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle radial gold & black gradient for luxurious depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/90 via-transparent to-[#111111]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
      </div>

      {/* Decorative Floating Top Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 pt-20 pb-16 flex flex-col items-center text-center">
        {/* Brand Logo & Decorative Crown */}
        <div className="mb-6 flex flex-col items-center select-none animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-6 rounded-full border border-gold-400/20 bg-gold-400/5 text-gold-400 text-[10px] font-space tracking-[0.2em] uppercase">
            <Sparkles className="h-3 w-3 animate-pulse" />
            Voted Pune's Premier Hospitality Brand
          </div>
          <SilkRouteLogo className="h-28 w-20 md:h-36 md:w-24 mb-6" showText={true} variant="vertical" textColor="light" />
        </div>

        {/* Elegant Primary Headline */}
        <h2 className="font-serif italic font-medium text-4xl sm:text-5xl md:text-7xl lg:text-[5rem] text-[#F8F6F0] leading-tight max-w-4xl tracking-tight select-none">
          Fresh Meals. <span className="gold-gradient-text not-italic font-bold font-space">Exceptional Taste.</span> Every Day.
        </h2>

        {/* Secondary Subheadline */}
        <p className="font-sans font-light text-[#F8F6F0]/80 text-base sm:text-lg md:text-xl max-w-2xl mt-6 leading-relaxed tracking-wide">
          Premium Breakfast, Lunch, Dinner & customized catering services for professionals, office boards, and events in Pune.
        </p>

        {/* Visual Callouts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 mb-10 w-full max-w-3xl">
          {[
            { text: "Fresh Daily Recipes", count: "100%" },
            { text: "Pure Hygiene Kitchen", count: "A Grade" },
            { text: "Hinjewadi Deliveries", count: "Phase 1 - 3" },
            { text: "Catering Excellence", count: "Up to 1000" }
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-3 rounded-lg border border-gold-400/10">
              <span className="block font-space font-bold text-gold-400 text-lg md:text-xl">{stat.count}</span>
              <span className="block font-sans text-xs text-[#F8F6F0]/60 mt-1 uppercase tracking-wider">{stat.text}</span>
            </div>
          ))}
        </div>

        {/* Dynamic Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
          {/* Order on WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-space font-medium tracking-wider rounded-md text-sm transition-all duration-300 shadow-lg shadow-teal-950/40 hover:-translate-y-0.5 active:translate-y-0 scale-hover"
          >
            <MessageSquare className="h-4.5 w-4.5 fill-white" />
            ORDER ON WHATSAPP
          </a>

          {/* Call Now */}
          <a
            href="tel:+919270434070"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-[#111111] font-space font-bold tracking-wider rounded-md text-sm transition-all duration-300 shadow-lg shadow-gold-500/10 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Phone className="h-4.5 w-4.5 fill-[#111111]" />
            CALL VIVEK NOW
          </a>

          {/* Request Catering Quote */}
          <button
            onClick={onCateringClick}
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#D4AF37]/30 hover:border-[#D4AF37]/80 bg-white/5 hover:bg-[#D4AF37]/5 text-[#F8F6F0] hover:text-[#D4AF37] font-space font-medium tracking-wider rounded-md text-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Calendar className="h-4.5 w-4.5" />
            REQUEST CATERING QUOTE
          </button>
        </div>
      </div>

      {/* Luxury Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none opacity-60">
        <span className="font-space text-[10px] tracking-[0.3em] uppercase text-gold-400/80">Scroll to Explore</span>
        <div className="w-5 h-8 border border-gold-400/30 rounded-full flex justify-center p-[2px]">
          <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce mt-1" />
        </div>
      </div>
    </section>
  );
}
