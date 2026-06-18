import React from "react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquareQuote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 bg-[#111111]">
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.015)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            ESTEEMED PATRONAGE
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
            Our Satisfied <span className="not-italic font-space font-bold gold-gradient-text">Corporate Patrons</span>
          </h3>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto opacity-60 mb-6" />
          <p className="font-sans font-light text-[#F8F6F0]/70 text-sm sm:text-base leading-relaxed">
            Read pure organic thoughts shared directly by multinational HRs, busy office tech leads, and families celebrating key milestones with Vivek’s teams.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="group relative p-8 rounded-xl border border-gold-400/5 bg-[#1C1C1C]/40 hover:border-[#D4AF37]/30 transition-all duration-300 shadow-xl flex flex-col justify-between overflow-hidden"
            >
              {/* Decorative quotation mark */}
              <span className="absolute -top-3 -right-3 text-[#F8F6F0]/[0.02] pointer-events-none group-hover:text-gold-400/[0.04] transition-colors duration-300">
                <MessageSquareQuote className="h-28 w-28" />
              </span>

              <div>
                {/* Score rating stars */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(t.rating)].map((_, index) => (
                    <Star key={index} className="h-4.5 w-4.5 text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>

                {/* Body message */}
                <p className="font-sans font-light text-xs sm:text-sm text-[#F8F6F0]/80 leading-relaxed italic pr-2">
                  "{t.review}"
                </p>
              </div>

              {/* Author Row */}
              <div className="border-t border-gold-400/5 pt-6 mt-8 flex items-center gap-4 text-left">
                {/* Photo initials placeholder */}
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-gold-400/10 to-gold-400/30 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] font-space font-bold text-xs select-none">
                  {t.avatar}
                </div>
                
                <div>
                  <h4 className="font-space font-bold text-xs text-[#FAF6E6] tracking-wide">
                    {t.name}
                  </h4>
                  <p className="font-sans text-[10px] text-[#F8F6F0]/50 tracking-wide mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
