import React, { useState, useEffect } from "react";
import { MessageSquare, PhoneCall, X, Send } from "lucide-react";

export function FloatingWhatsApp() {
  const [showNotification, setShowNotification] = useState(false);
  const whatsappUrl = "https://wa.me/919270434070?text=Hi%20Silk%20Route%20Diner%20team,%20I'd%20like%20to%20inquire%20about%20ordering%20meals%20for%20today.";

  useEffect(() => {
    // Show a small premium notification badge after 4 seconds to catch interest
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none text-right">
      
      {/* Small notification chat suggestion bubble */}
      {showNotification && (
        <div className="pointer-events-auto max-w-[260px] bg-stone-900 border border-gold-400/20 text-[#F8F6F0] p-3.5 rounded-xl shadow-2xl relative animate-slide-in flex flex-col gap-2.5">
          <button
            onClick={() => setShowNotification(false)}
            aria-label="Close message popover"
            className="absolute top-2.5 right-2.5 text-[#F8F6F0]/40 hover:text-white cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
          
          <div className="flex gap-2 items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-space text-[10px] tracking-widest text-[#D4AF37] uppercase font-bold">
              Vivek is Online
            </span>
          </div>

          <p className="font-sans text-[11px] text-[#F8F6F0]/85 leading-normal">
            "Taste something special today! Let's tailor an offline plan, direct lunch delivery, or birthday menu."
          </p>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setShowNotification(false)}
            className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-550 text-white rounded text-[10px] font-space font-bold uppercase tracking-wider transition-colors"
          >
            Chat Now
            <Send className="h-2.5 w-2.5" />
          </a>
        </div>
      )}

      {/* Primary Floating Circle Trigger */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="pointer-events-auto h-14 w-14 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 border border-emerald-400/20 flex items-center justify-center text-white shadow-2xl shadow-emerald-950/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 group relative cursor-pointer"
      >
        {/* Pulsing indicator circle behind */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping -z-10 opacity-75" />
        
        <MessageSquare className="h-6 w-6 stroke-[2] fill-white group-hover:scale-110 transition-transform duration-300" />
      </a>
    </div>
  );
}
