import React, { useState, useEffect } from "react";
import { SilkRouteLogo } from "./SilkRouteLogo";
import { Menu, X, ArrowUpRight, MessageSquare, PhoneCall } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Today's Specials", href: "#todays-special" },
    { label: "Elite Catering", href: "#catering" },
    { label: "Visual Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#111111]/90 backdrop-blur-md border-b border-gold-400/10 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Logo container */}
          <a href="#home" className="flex items-center">
            <SilkRouteLogo className="h-11 w-8" showText={true} textColor="light" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="relative font-space text-[11px] font-semibold tracking-widest uppercase text-[#F8F6F0]/80 hover:text-gold-400 transition-colors duration-250 py-1.5 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="mailto:sisamwoodart2026@gmail.com"
              className="font-space text-[10px] tracking-wider uppercase text-gold-400 hover:text-white transition-colors duration-250 font-semibold"
            >
              Catering Support
            </a>
            
            <a
              href="#catering"
              className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-gold-400 hover:bg-gold-350 text-[#111111] font-space font-bold text-[10px] tracking-widest uppercase rounded cursor-pointer transition-all shadow-md shadow-gold-500/5 hover:-translate-y-0.5 active:translate-y-0"
            >
              REQUEST QUOTE
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden h-10 w-10 border border-gold-400/20 bg-[#1C1C1C]/70 hover:bg-[#1C1C1C] flex items-center justify-center text-[#F8F6F0] rounded cursor-pointer transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#111111]/95 backdrop-blur-lg border-b border-gold-400/10 shadow-2xl z-40 animate-slide-in text-center p-6 space-y-6">
            <div className="flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-space text-xs font-semibold tracking-widest uppercase text-[#F8F6F0] hover:text-[#D4AF37] transition-colors py-2 block border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href="https://wa.me/919270434070"
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-emerald-600 text-white font-space font-bold text-xs tracking-wider uppercase rounded"
              >
                <MessageSquare className="h-4 w-4 fill-white" />
                WhatsApp Message
              </a>
              
              <a
                href="#catering"
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 bg-gold-400 text-[#111111] font-space font-bold text-xs tracking-wider uppercase rounded"
              >
                Request Custom Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
