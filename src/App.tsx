import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutUs } from "./components/AboutUs";
import { Services } from "./components/Services";
import { TodaysSpecial } from "./components/TodaysSpecial";
import { Catering } from "./components/Catering";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { FoodGallery } from "./components/FoodGallery";
import { Testimonials } from "./components/Testimonials";
import { ContactAndMap } from "./components/ContactAndMap";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  const handleScrollToCatering = () => {
    const section = document.getElementById("catering");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-[#D4AF37]/20 selection:text-gold-400">
      
      {/* Sticky Premium Navbar */}
      <Navbar />

      {/* Hero section */}
      <Hero onCateringClick={handleScrollToCatering} />

      {/* About Section */}
      <AboutUs />

      {/* Services Section */}
      <Services onCateringClick={handleScrollToCatering} />

      {/* Today's Special Editable Section */}
      <TodaysSpecial />

      {/* Why Choose Us Pledge Cards */}
      <WhyChooseUs />

      {/* B2B / Corporate Catering Inquiry Section */}
      <Catering />

      {/* Food Presentation Lightbox Gallery */}
      <FoodGallery />

      {/* Testimonials Review Slider Grid */}
      <Testimonials />

      {/* Interactive Map, Locality Contacts, Open Hours Section */}
      <ContactAndMap />

      {/* Elegant Golden-bounded Footer */}
      <Footer />

      {/* Smart notification-badged Floating WhatsApp Trigger */}
      <FloatingWhatsApp />

    </div>
  );
}
