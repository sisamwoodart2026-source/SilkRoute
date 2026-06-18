import React from "react";
import { Leaf, ShieldCheck, FileText, Clock, ThumbsUp, ChefHat, Award, Smile } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      title: "Fresh Ingredients",
      desc: "We procure pesticide-free vegetables, farm-raised organic eggs, and high-purity single-source dairy daily.",
      icon: Leaf
    },
    {
      title: "Hygienic Kitchen",
      desc: "Our kitchens undergo professional sanitary deep cleans twice daily, conforming to international standards.",
      icon: ShieldCheck
    },
    {
      title: "Customized Menus",
      desc: "Fully bespoke menu adjustments, catering to distinct dietary requirements (Vegan, Keto, low-sodium, Jains).",
      icon: FileText
    },
    {
      title: "Timely Delivery",
      desc: "Structured double-sealed thermal transit boxes ensure your meals arrive piping hot exactly as scheduled.",
      icon: Clock
    },
    {
      title: "Affordable Premium Quality",
      desc: "Luxury-restaurant caliber taste, visual panache, and pristine execution priced optimally for standard office subscriptions.",
      icon: Award
    },
    {
      title: "Corporate Catering Expertise",
      desc: "Over 9 years managing multi-site buffets, boardroom VVIP dinners, and high-speed box lunches around Pune's tech corridor.",
      icon: ChefHat
    },
    {
      title: "Customer Satisfaction",
      desc: "A stellar 4.8+ user satisfaction feedback score across multiple Pune corporate and co-housing communities.",
      icon: Smile
    },
    {
      title: "Professional Service",
      desc: "Impeccably uniformed staff, highly trained banquet managers, and specialized cooks certified in hygiene standards.",
      icon: ThumbsUp
    }
  ];

  return (
    <section className="relative py-24 bg-[#111111]/90 overflow-hidden">
      <div className="absolute left-0 top-10 w-80 h-80 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            THE SILK ROUTE PLEDGE
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
            Why Discerning Clients <span className="not-italic font-space font-bold gold-gradient-text">Choose Us</span>
          </h3>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto opacity-60 mb-6" />
          <p className="font-sans font-light text-[#F8F6F0]/70 text-sm sm:text-base leading-relaxed">
            Our metrics aren't just built on delicious flavors. We are driven strictly by visual luxury, rigid hygiene protocols, and absolute service punctuality.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-xl border border-gold-400/5 bg-[#1C1C1C]/40 hover:bg-[#1C1C1C]/75 hover:border-gold-400/25 transition-all duration-300 shadow-md hover:-translate-y-1 overflow-hidden"
              >
                {/* Background soft glow on hovering */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="h-10 w-10 shrink-0 rounded bg-gold-400/5 border border-gold-400/10 flex items-center justify-center text-gold-400 mb-5 relative z-10 group-hover:bg-[#D4AF37] group-hover:text-[#111111] transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                
                <h4 className="font-space font-bold text-sm text-[#FAF6E6] group-hover:text-[#D4AF37] transition-colors duration-250 mb-2 relative z-10">
                  {feat.title}
                </h4>
                
                <p className="font-sans text-xs text-[#F8F6F0]/65 leading-relaxed relative z-10">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
