import React from "react";
import { SilkRouteLogo } from "./SilkRouteLogo";
import { Phone, MessageSquare, MapPin, Mail, ChevronRight, Sparkles } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#about" },
    { label: "Catering Solutions", href: "#catering" },
    { label: "Menu Specials", href: "#todays-special" },
    { label: "Food Gallery", href: "#gallery" },
    { label: "Contact Us", href: "#contact" }
  ];

  const services = [
    { label: "Daily Breakfast Subscription", href: "#services" },
    { label: "Corporate Team Lunches", href: "#services" },
    { label: "Bespoke Office Bento Boxes", href: "#services" },
    { label: "VVIP Boardroom Catering", href: "#services" },
    { label: "Special Milestone Events", href: "#services" },
    { label: "Festive Catering Spreads", href: "#services" }
  ];

  return (
    <footer className="relative bg-[#111111] pt-20 pb-8 border-t border-gold-400/10 overflow-hidden text-left">
      {/* Visual top border golden bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-16 border-b border-gold-400/5 items-start">
          
          {/* Column 1: Brand Logo & Mission */}
          <div className="md:col-span-4 space-y-5">
            <SilkRouteLogo className="h-14 w-10" showText={true} textColor="light" />
            <p className="font-sans font-light text-xs text-[#F8F6F0]/60 leading-relaxed">
              Serving premium curated breakfast, lunch, and dinner subscriptions alongside elite, award-class corporate and office catering operations throughout Hinjewadi Phase 3 and broader Pune.
            </p>

            <div className="flex items-center gap-2 text-gold-400 text-[10px] font-space tracking-widest uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              The Pinnacle of Culinary Integrity
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-space font-bold text-xs text-gold-400 uppercase tracking-widest">
              Quick links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 font-sans text-xs text-[#F8F6F0]/65 hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-3 w-3 text-gold-400/40 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate Services */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-space font-bold text-xs text-gold-400 uppercase tracking-widest">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 font-sans text-xs text-[#F8F6F0]/65 hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-3 w-3 text-gold-400/40 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Core metadata */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-space font-bold text-xs text-gold-400 uppercase tracking-widest">
              Need Assistance?
            </h4>
            <ul className="space-y-3.5">
              <li className="flex gap-2.5 items-start">
                <MapPin className="h-4.5 w-4.5 text-gold-400 shrink-0 mt-0.5" />
                <span className="font-sans text-xs text-[#F8F6F0]/70 leading-relaxed">
                  Hinjewadi Phase 3, Pune,<br />
                  Maharashtra, India
                </span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                <a
                  href="tel:+919270434070"
                  className="font-sans text-xs text-[#F8F6F0]/70 hover:text-white transition-colors"
                >
                  +91 92704 34070 / +91 98313 88763
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                <a
                  href="mailto:sisamwoodart2026@gmail.com"
                  className="font-sans text-xs text-[#F8F6F0]/70 hover:text-white transition-colors break-all"
                >
                  sisamwoodart2026@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower copyright row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="font-sans text-[10px] text-[#F8F6F0]/40 tracking-wide">
            &copy; {currentYear} Silk Route Diner. All Rights Reserved. Crafted with pristine hospitality principles under Vivek's supervision.
          </p>

          <div className="flex items-center gap-4 text-[10px] font-space text-[#F8F6F0]/40 uppercase tracking-widest">
            <a href="#about" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <span className="text-[#F8F6F0]/10">•</span>
            <a href="#services" className="hover:text-gold-400 transition-colors">Catering Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
