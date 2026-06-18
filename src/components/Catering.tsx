import React, { useState } from "react";
import { Coffee, GraduationCap, Utensils, CalendarDays, Award, Milestone, MapPin, Sparkles, Send, CheckCircle2, MessageSquare, PhoneCall } from "lucide-react";

export function Catering() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Corporate Meeting",
    numberOfGuests: 25,
    date: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validatedError, setValidatedError] = useState("");
  const [supabaseSyncing, setSupabaseSyncing] = useState(false);
  const [sqlInstructions, setSqlInstructions] = useState<string | null>(null);

  const cateringCategories = [
    { title: "Corporate Meetings", icon: Milestone, desc: "Aromatic board lunch bento platters served with absolute minimal noise pollution." },
    { title: "Team Lunches", icon: Utensils, desc: "Frictionless complete buffet lines cooked premium for multinatonal groups." },
    { title: "Office Events", icon: Sparkles, desc: "Bespoke culinary themes curated directly around brand launches or milestones." },
    { title: "Training Sessions", icon: GraduationCap, desc: "Healthy active brain food selections of wholesome, energized catering menus." },
    { title: "Conferences", icon: Award, desc: "A-Z catering infrastructure managing up to 1000 delegates with strict quality guarantees." },
    { title: "Birthday Parties", icon: CalendarDays, desc: "Exquisite visual setups and high-end interactive live-action food counters." },
    { title: "Family Celebrations", icon: Coffee, desc: "Impeccable dining curations for anniversaries, rituals and home blessings." },
    { title: "Social Gatherings", icon: MapPin, desc: "Heavy bite size custom appetizers, mocktails, and live barbecuing setups." }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setValidatedError("");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!formData.name || !formData.phone || !formData.email || !formData.date) {
      setValidatedError("Please fill out all mandatory marked inputs.");
      return;
    }

    if (formData.phone.length < 10) {
      setValidatedError("Please enter a valid 10-digit Indian phone number.");
      return;
    }

    setSupabaseSyncing(true);
    setSqlInstructions(null);
    setValidatedError("");

    // Cache inquiry locally as robust fallback
    const existingInquiries = JSON.parse(localStorage.getItem("SILK_ROUTE_INQUIRIES") || "[]");
    const newInquiry = {
      ...formData,
      id: "inq_" + Date.now(),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem("SILK_ROUTE_INQUIRIES", JSON.stringify([newInquiry, ...existingInquiries]));

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.code === "TABLE_NOT_FOUND" && result.sqlNeeded) {
          setSqlInstructions(result.sqlNeeded);
          setValidatedError("Table 'catering_inquiries' is missing in your Supabase project. See the SQL setup code below!");
        } else if (result.code === "RLS_ERROR" && result.sqlNeeded) {
          setSqlInstructions(result.sqlNeeded);
          setValidatedError(result.error);
        } else {
          setValidatedError(result.error || "An integration issue occurred while saving to Supabase.");
        }
        return;
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setValidatedError("Cannot connect to server API. Check that secrets are correct and proxy server is operational.");
    } finally {
      setSupabaseSyncing(false);
    }
  };

  // Generate WhatsApp Callback for immediate Vivek response
  const handleWhatsAppForward = () => {
    const text = `Hi Vivek, I've just requested a premium catering quote via your Silk Route Diner website:\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Email:* ${formData.email}\n` +
      `*Event:* ${formData.eventType}\n` +
      `*Guests:* ${formData.numberOfGuests} pax\n` +
      `*Scheduled Date:* ${formData.date}\n` +
      `*Details:* ${formData.message || "N/A"}`;
    
    const encoded = encodeURIComponent(text);
    return `https://wa.me/919270434070?text=${encoded}`;
  };

  return (
    <section id="catering" className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Catering services cards */}
          <div className="lg:col-span-7">
            <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              PREMIUM B2B & EVENT SOLUTIONS
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
              Corporate & <span className="not-italic font-space font-bold gold-gradient-text">Event Catering</span>
            </h3>
            
            <div className="w-12 h-[2px] bg-gradient-to-r from-gold-400 to-transparent mb-8" />

            <p className="font-sans font-light text-[#F8F6F0]/85 text-base leading-relaxed mb-8">
              At Silk Route Diner, we specialize in high-concept cuisine and meticulous service. Partner with Vivek and our master cooks to design healthy, clean, visual buffet installations and custom bento menus suited perfectly to your timelines.
            </p>

            {/* Grid of catering categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cateringCategories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-lg border border-gold-400/5 bg-[#1C1C1C]/40 hover:border-gold-400/20 transition-all duration-300 flex gap-4 text-left group"
                  >
                    <div className="h-10 w-10 shrink-0 rounded bg-gold-400/5 border border-gold-400/10 flex items-center justify-center text-gold-400 group-hover:bg-[#D4AF37] group-hover:text-[#111111] transition-all duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-space font-bold text-sm text-[#FAF6E6] group-hover:text-[#D4AF37] transition-colors duration-250 mb-1">
                        {cat.title}
                      </h4>
                      <p className="font-sans text-xs text-[#F8F6F0]/60 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Premium Inquiry Form */}
          <div className="lg:col-span-5 w-full">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-gold-400/15 bg-stone-900/40 relative shadow-2xl overflow-hidden">
              {/* Gold border top line accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="text-left">
                  <div className="flex items-center gap-1.5 mb-4 text-[10px] font-space text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded w-max">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Supabase Active Sync
                  </div>
                  <h4 className="font-space font-bold text-xl text-[#FAF6E6] mb-1">Catering Inquiry</h4>
                  <p className="font-sans text-xs text-[#F8F6F0]/65 mb-6">
                    Fill out our high-end planning form. Under Vivek's oversight, dynamic quotes are processed within 1 hour.
                  </p>

                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Vivek / Corporate Planner"
                        className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/30 transition-colors"
                      />
                    </div>

                    {/* Contact details row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div>
                        <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 98313 88763"
                          className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/30 transition-colors"
                        />
                      </div>
                      
                      {/* Email */}
                      <div>
                        <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. name@company.com"
                          className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/30 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Event selection row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Event type */}
                      <div>
                        <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                          Event Type *
                        </label>
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 transition-colors"
                        >
                          <option>Corporate Meeting</option>
                          <option>Team Lunch / Dinner</option>
                          <option>Office Catering Setup</option>
                          <option>Birthday Milestone</option>
                          <option>Family Celebration</option>
                          <option>Social Gathering</option>
                          <option>Adhoc Customs</option>
                        </select>
                      </div>

                      {/* Number of Guests */}
                      <div>
                        <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                          Estimated Guests *
                        </label>
                        <input
                          type="number"
                          name="numberOfGuests"
                          required
                          min={5}
                          max={2000}
                          value={formData.numberOfGuests}
                          onChange={handleInputChange}
                          className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Event Date */}
                    <div>
                      <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                        Select Event Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 focus:text-white transition-colors text-white"
                      />
                    </div>

                    {/* Additional Message */}
                    <div>
                      <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                        Bespoke Requirements / Menu Theme Details
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="e.g. Premium North Indian menu layout with live counters, custom spice requests..."
                        className="w-full bg-[#1C1C1C] border border-gold-400/10 rounded-md px-3.5 py-3 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/30 transition-colors resize-none mb-1"
                      />
                    </div>
                  </div>

                  {/* Error Notification */}
                  {validatedError && (
                    <div className="space-y-1 mt-3">
                      <p className="text-red-400 text-[10px] font-space uppercase tracking-wider flex items-center gap-1">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {validatedError}
                      </p>
                    </div>
                  )}

                  {/* SQL setup instructions inside form panel */}
                  {sqlInstructions && (
                    <div className="mt-4 p-4 rounded-lg bg-[#2D2D2D]/60 border border-gold-400/20 text-left animate-slide-in">
                      <p className="font-space font-bold text-[#D4AF37] text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                        Supabase SQL Setup Code
                      </p>
                      <p className="font-sans text-[10px] text-[#F8F6F0]/80 leading-normal mb-3">
                        Please paste and run this inside your Supabase SQL Editor to create the target table:
                      </p>
                      <pre className="p-2 rounded bg-black/60 font-mono text-[9px] text-[#D4AF37] overflow-x-auto select-all cursor-pointer">
                        {sqlInstructions}
                      </pre>
                      <p className="font-sans text-[9px] text-[#F8F6F0]/50 mt-1.5 leading-normal">
                        Click on the text block above to select and copy.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={supabaseSyncing}
                    className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-[#111111] font-space font-bold text-xs tracking-wider uppercase rounded-md transition-all duration-300 shadow-lg shadow-gold-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {supabaseSyncing ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#111111] border-t-transparent rounded-full animate-spin shrink-0" />
                        SYNCING TO SUPABASE...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        SUBMIT QUOTE INQUIRY
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* SUCCESS STATE */
                <div className="text-center py-8 animate-fade-in text-[#FAF6E6]">
                  <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-5 stroke-[1.5]" />
                  <h4 className="font-space font-bold text-2xl mb-1.5">Inquiry Received</h4>
                  <span className="font-space text-[10px] text-gold-400 tracking-widest uppercase block mb-4">
                    Reference ID: SRD-{Math.floor(1000 + Math.random() * 9000)}
                  </span>
                  
                  <div className="w-12 h-[2px] bg-gold-400/30 mx-auto mb-6" />

                  <p className="font-sans font-light text-xs text-[#F8F6F0]/85 leading-relaxed max-w-xs mx-auto mb-8">
                    Your luxury catering requirements have been logged securely. Vivek's planning advisors will contact you immediately via email ({formData.email}) or phone ({formData.phone}).
                  </p>

                  <div className="space-y-3">
                    {/* Send direct click-to-WhatsApp backup */}
                    <a
                      href={handleWhatsAppForward()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-550 text-white font-space font-bold text-xs tracking-wider rounded transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 fill-white" />
                      FORWARD TO VIVEK ON WHATSAPP
                    </a>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          phone: "",
                          email: "",
                          eventType: "Corporate Meeting",
                          numberOfGuests: 25,
                          date: "",
                          message: ""
                        });
                      }}
                      className="w-full text-xs font-space text-[#F8F6F0]/40 hover:text-white underline tracking-wider underline-offset-4 uppercase mt-3 transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple fallback helper component
function AlertTriangle({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
