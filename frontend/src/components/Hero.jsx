// src/components/Hero.jsx
import React from "react";
import { MapPin, ShieldCheck, Building2 } from "lucide-react";
import coverImg from "../assets/cover.png";

const NAVY = "#06122E";
const GOLD = "#C9A227";

function InfoCard({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-[#06122E]/90 backdrop-blur-md px-5 py-4 shadow-xl border border-white/10">
      <div className="h-12 w-12 rounded-xl grid place-items-center bg-white/10 border border-white/10">
        <Icon className="h-6 w-6" style={{ color: GOLD }} />
      </div>
      <div>
        <p className="text-white font-semibold tracking-wide">{title}</p>
        <p className="text-white/70 text-sm">{subtitle}</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full">
      
      {/* FULL WIDTH CONTAINER */}
      <div className="relative w-full h-[75vh] min-h-[500px] overflow-hidden">

        {/* Background Image - NO CROP */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#06122E]">
          <img
            src={coverImg}
            alt="Luxury Apartment"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Dark Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06122E]/90 via-[#06122E]/70 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">
          <div className="max-w-xl">

            <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.22em] uppercase border border-white/15 bg-white/10 text-white">
              Premium Living • Ratmalana
            </p>

            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Experience{" "}
              <span style={{ color: GOLD }}>
                Luxury Living
              </span>
              <br />
              in{" "}
              <span className="italic font-semibold text-[#FFFDD0]">
                Ratmalana
              </span>
            </h1>

            <p className="mt-4 text-white/80 text-base md:text-lg">
              Your dream home awaits with elegant interiors, modern amenities,
              and a peaceful luxury lifestyle.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#inquiry"
                className="rounded-full px-6 py-3 font-semibold text-sm shadow-lg"
                style={{ background: GOLD, color: NAVY }}
              >
                Book a Visit
              </a>

              <a
                href="#gallery"
                className="rounded-full px-6 py-3 font-semibold text-sm text-white border border-white/20 bg-white/10 hover:bg-white/20 transition"
              >
                View Gallery
              </a>
            </div>

            {/* Info Cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InfoCard
                icon={MapPin}
                title="Ratmalana"
                subtitle="Prime Location"
              />
              <InfoCard
                icon={ShieldCheck}
                title="24/7 Security"
                subtitle="Fully Protected"
              />
              <InfoCard
                icon={Building2}
                title="243 Apartments"
                subtitle="Luxury Units"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
