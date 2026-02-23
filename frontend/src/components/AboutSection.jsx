// src/components/AboutSection.jsx
import React from "react";

// Replace with your about cover image:
// import aboutImg from "../assets/about.png";
const aboutImg =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=2400&q=80";

const NAVY = "#06122E";
const GOLD = "#C9A227";

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Image */}
        <div className="relative overflow-hidden rounded-[2rem] border border-black/10 shadow-xl">
          <img
            src={aboutImg}
            alt="About us"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#06122E]/70 to-transparent" />
          <div className="absolute left-6 bottom-6">
            <p className="text-white/80 text-sm tracking-[0.25em] uppercase">
              About Sharukkan
            </p>
            <p className="text-white text-2xl font-extrabold mt-2">
              Creating Exceptional Living Experiences
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="rounded-[2rem] border border-black/10 bg-white/60 backdrop-blur-md shadow-xl p-8 flex flex-col justify-center">
          <p
            className="text-xs tracking-[0.25em] uppercase font-bold"
            style={{ color: NAVY }}
          >
            Comfort • Elegance • Lifestyle
          </p>

          <h2 className="mt-3 text-3xl font-extrabold" style={{ color: NAVY }}>
            Luxury that feels like home
          </h2>

          <p className="mt-4 text-slate-700 leading-relaxed">
            Our apartments are designed with premium finishes, smart spaces, and
            peaceful surroundings. Enjoy city convenience with a luxury
            experience — built for modern living.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/about"
              className="rounded-full px-6 py-3 font-semibold text-sm shadow-lg border border-black/10"
              style={{ background: GOLD, color: NAVY }}
            >
              Learn More
            </a>
            <a
              href="#inquiry"
              className="rounded-full px-6 py-3 font-semibold text-sm border border-black/10 bg-white hover:bg-white/80 transition"
              style={{ color: NAVY }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
