import React from "react";
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";

export function ContactAndMap() {
  const mapIframeUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s0x3bc2bc2e30f1d1ef:0xbf2c80327f27fb33!2sHinjawadi+Phase+3%2C+Hinjawadi%2C+Maane%2C+Maharashtra+411057!3m2!1d18.5793!2d73.6872!5m2!1sen!2sin";
  
  const directionsUrl = "https://maps.google.com/?q=Hinjewadi+Phase+3+Pune+Maharashtra+India";

  return (
    <section id="contact" className="relative py-24 bg-[#111111]/95 text-left border-t border-gold-400/5">
      <div className="absolute left-1/3 top-10 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.015)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Hand-picked business metadata cards */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
                SAY HELLO TO VIVEK
              </span>
              <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
                Contact <span className="not-italic font-space font-bold gold-gradient-text">Silk Route</span>
              </h3>
              <div className="w-12 h-[2px] bg-gradient-to-r from-gold-400 to-transparent" />
            </div>

            {/* Quick Core info cards */}
            <div className="space-y-4">
              
              {/* Maps Address details */}
              <div className="p-4.5 rounded-lg border border-gold-400/5 bg-[#1C1C1C]/40 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded bg-gold-400/5 border border-gold-400/10 flex items-center justify-center text-gold-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs text-[#FAF6E6] tracking-wide uppercase mb-1">
                    Catering Kitchen HQ
                  </h4>
                  <p className="font-sans text-xs text-[#F8F6F0]/75 leading-relaxed">
                    Hinjewadi Phase 3, Pune,<br />
                    Maharashtra, India
                  </p>
                </div>
              </div>

              {/* Direct contacts and phone */}
              <div className="p-4.5 rounded-lg border border-gold-400/5 bg-[#1C1C1C]/40 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded bg-gold-400/5 border border-gold-400/10 flex items-center justify-center text-gold-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs text-[#FAF6E6] tracking-wide uppercase mb-1">
                    Direct Contact Numbers
                  </h4>
                  <p className="font-sans text-xs text-[#F8F6F0]/75 leading-relaxed">
                    <span className="text-gold-400 font-medium">Vivek (WhatsApp):</span> +91 92704 34070<br />
                    <span className="text-[#F8F6F0]/50">Secondary Query Line:</span> +91 98313 88763
                  </p>
                </div>
              </div>

              {/* Working operations timeframe hours */}
              <div className="p-4.5 rounded-lg border border-gold-400/5 bg-[#1C1C1C]/40 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded bg-gold-400/5 border border-gold-400/10 flex items-center justify-center text-gold-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs text-[#FAF6E6] tracking-wide uppercase mb-1">
                    Operations & Delivery Hours
                  </h4>
                  <p className="font-sans text-xs text-[#F8F6F0]/75 leading-relaxed">
                    <span className="text-gold-400 font-medium">Daily:</span> 7:00 AM – 11:00 PM IST<br />
                    <span className="text-[#F8F6F0]/50 font-light">Office Bulk Buffets: Conforms to roster bookings schedule.</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Quick call to action touch buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://wa.me/919270434070"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-emerald-500/25 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-400 font-space font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                <MessageSquare className="h-4 w-4 fill-emerald-500/10" />
                WhatsApp Message
              </a>
              <a
                href="tel:+919270434070"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-[#D4AF37]/25 bg-[#D4AF37]/5 hover:bg-[#D4AF37]/15 text-[#D4AF37] font-space font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call Vivek Now
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps centered layout */}
          <div className="lg:col-span-7 w-full h-[400px] sm:h-[450px] relative">
            <div className="w-full h-full rounded-xl overflow-hidden glass-panel border border-[#D4AF37]/10 relative z-10">
              
              {/* Embedded premium maps iframe */}
              <iframe
                src={mapIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.2) brightness(0.9)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Silk Route Diner Hinjewadi Phase 3 Pune Maps Locality"
              />

              {/* Floating Maps CTA bar */}
              <div className="absolute bottom-5 left-5 right-5 z-20 p-4.5 rounded-lg bg-stone-950/90 backdrop-blur-md border border-gold-400/15 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-space font-bold text-xs text-gold-400">Locating Us</h4>
                  <p className="font-sans text-[11px] text-[#F8F6F0]/70 mt-0.5">
                    Hinjewadi Phase 3, Pune Tech Corridor. Serving all Phase 1, 2, and 3 zones.
                  </p>
                </div>
                
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-gold-400 hover:bg-gold-350 text-[#111111] font-space font-bold text-[10px] tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer shadow-md"
                >
                  GET DIRECTIONS
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Aesthetic under-cards border offset */}
            <div className="absolute inset-2 border border-gold-400/10 hover:border-gold-400/20 translate-x-3 translate-y-3 rounded-xl z-0 pointer-events-none transition-colors" />
          </div>

        </div>
      </div>
    </section>
  );
}
