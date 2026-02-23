import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Gallery from "./pages/Gallery.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";


import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Inquiries from "./pages/Inquiries.jsx";
import Apartments from "./pages/Apartment.jsx";


export default function App() {
  return (
    <div className="min-h-screen bg-[#0E1A2B] text-brandText">
      {/* Content Wrapper */}
      <div className="relative z-10">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/inquiries" element={<Inquiries />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/apartments" element={<Apartments />} />
            
          </Routes>
        </main>

        <Footer />
        <WhatsAppFloat
          phone="+94714625625"
          message="Hi! I’m interested in your apartments."
        />
      </div>
    </div>
  );
}