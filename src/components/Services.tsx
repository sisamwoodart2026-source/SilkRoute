import React from "react";
import { Coffee, UtensilsCrossed, Moon, Compass, Gift, Briefcase, Building2, ChevronRight, MessageSquare, ArrowRight } from "lucide-react";

interface ServicesProps {
  onCateringClick: () => void;
}

export function Services({ onCateringClick }: ServicesProps) {
  const serviceList = [
    {
      title: "Breakfast",
      description: "Freshly prepared morning meals made with quality ingredients to fuel your busy mornings in Hinjewadi.",
      icon: Coffee,
      bg: "https://images.unsplash.com/photo-1496042399014-dc73c4f2bde1?auto=format&fit=crop&q=80&w=600",
      type: "meal",
      ctaLabel: "View Breakfast Specials",
      linkTo: "#todays-special"
    },
    {
      title: "Lunch (Complete Meal)",
      description: "Nutritious and delicious complete meals designed for pristine taste, wellness, and individual or team satisfaction.",
      icon: UtensilsCrossed,
      bg: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600",
      type: "meal",
      ctaLabel: "View Lunch Specials",
      linkTo: "#todays-special"
    },
    {
      title: "Dinner (Complete Meal)",
      description: "Flavorful evening meals prepared fresh every day by specialized masters of deep regional spices.",
      icon: Moon,
      bg: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600",
      type: "meal",
      ctaLabel: "View Dinner Specials",
      linkTo: "#todays-special"
    },
    {
      title: "Adhoc Special Menu",
      description: "Customized premium menu options tailored perfectly to bespoke cravings, unique nutritional mandates, or thematic designs.",
      icon: Compass,
      bg: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600",
      type: "catering",
      ctaLabel: "Order on WhatsApp",
      linkTo: "https://wa.me/919270434070?text=Hi%20Silk%20Route%20Diner,%20I'd%20like%20to%20know%20more%20about%20your%20Adhoc%20Special%20Menu."
    },
    {
      title: "Catering on Special Occasions",
      description: "Birthdays, anniversaries, celebrations, or intimate family milestones styled premium with customized layout stations.",
      icon: Gift,
      bg: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600",
      type: "catering",
      ctaLabel: "Request Catering Quote",
      isCustomClick: true
    },
    {
      title: "Office Catering",
      description: "Reliable meal solutions, cafeteria management, and premium corporate bento boxes for offices in Hinjewadi.",
      icon: Briefcase,
      bg: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600",
      type: "catering",
      ctaLabel: "Inquire Office Catering",
      isCustomClick: true
    },
    {
      title: "Corporate Catering",
      description: "Large-scale events, global conferences, VIP lunches, and board room sessions requiring absolute hospitality perfection.",
      icon: Building2,
      bg: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600",
      type: "catering",
      ctaLabel: "Inquire Corporate Quote",
      isCustomClick: true
    }
  ];

  return (
    <section id="services" className="relative py-24 bg-[#111111]/95">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 left-0 h-[100px] bg-gradient-to-b from-[#111111] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        
        {/* Intro Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            WHAT WE DO
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
            Sophisticated <span className="not-italic font-space font-bold gold-gradient-text">Hospitality Offerings</span>
          </h3>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto opacity-60 mb-6" />
          <p className="font-sans font-light text-[#F8F6F0]/70 text-sm sm:text-base leading-relaxed">
            From luxury individual dining to grand multisite corporate catering installations in Phase 3 Pune, we handle it all with impeccable taste and timing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceList.map((srv, index) => {
            const IconComponent = srv.icon;
            
            return (
              <div
                key={index}
                className="group relative h-[380px] rounded-xl overflow-hidden glass-panel border border-[#D4AF37]/10 flex flex-col justify-end p-6 transition-all duration-500 hover:border-[#D4AF37]/35 shadow-xl hover:-translate-y-1"
              >
                {/* Image Background */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={srv.bg}
                    alt={srv.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105 filter brightness-[0.3] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Luxury soft gradient inside Card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/70 to-transparent" />
                </div>

                {/* Floating Top Left Icon Badge */}
                <div className="absolute top-6 left-6 z-10 w-12 h-12 rounded-lg bg-[#2D2D2D]/90 backdrop-blur-md border border-[#D4AF37]/20 flex items-center justify-center text-gold-400 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="h-5.5 w-5.5" />
                </div>

                {/* Card Content (Bottom-aligned) */}
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-space tracking-widest text-[#D4AF37]/80 block mb-2 font-semibold">
                    {srv.type === "meal" ? "Subscribed Dining" : "Elite Catering"}
                  </span>
                  <h4 className="font-space font-bold text-xl text-[#F8F6F0] mb-2 tracking-wide group-hover:text-gold-300 transition-colors duration-350">
                    {srv.title}
                  </h4>
                  <p className="font-sans font-light text-xs text-[#F8F6F0]/85 leading-relaxed mb-4 opacity-90">
                    {srv.description}
                  </p>

                  <div className="w-full h-[1px] bg-gold-400/10 mb-4" />

                  {/* Call-to-action button */}
                  {srv.isCustomClick ? (
                    <button
                      onClick={onCateringClick}
                      type="button"
                      className="inline-flex items-center gap-2 text-xs font-space font-medium text-gold-400 hover:text-[#FAF6E6] transition-colors duration-250 cursor-pointer text-left"
                    >
                      {srv.ctaLabel}
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform duration-250 text-gold-400" />
                    </button>
                  ) : srv.linkTo?.startsWith("http") ? (
                    <a
                      href={srv.linkTo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-space font-medium text-gold-400 hover:text-white transition-colors duration-250"
                    >
                      {srv.ctaLabel}
                      <MessageSquare className="h-3.5 w-3.5 text-gold-400" />
                    </a>
                  ) : (
                    <a
                      href={srv.linkTo}
                      className="inline-flex items-center gap-2 text-xs font-space font-medium text-gold-400 hover:text-white transition-colors duration-250"
                    >
                      {srv.ctaLabel}
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform duration-250" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
