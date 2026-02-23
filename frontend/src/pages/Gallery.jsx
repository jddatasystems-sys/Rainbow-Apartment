// src/pages/Gallery.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";

import g1 from "../assets/services/s1.jpeg";
import g2 from "../assets/services/s2.png";
import g3 from "../assets/services/s3.jpeg";
import g4 from "../assets/services/s4.jpeg";
import g5 from "../assets/services/s5.jpeg";
import g6 from "../assets/services/s6.png";
import g7 from "../assets/services/s7.jpeg";
import g8 from "../assets/services/s8.jpeg";
import g9 from "../assets/services/s9.jpeg";
import g10 from "../assets/services/s10.jpeg";

// Rooms images
import g11 from "../assets/rooms/r1.jpg";
import g12 from "../assets/rooms/r2.jpg";
import g13 from "../assets/rooms/r3.jpg";
import g14 from "../assets/rooms/r4.jpg";
import g15 from "../assets/rooms/r5.jpg";
import g16 from "../assets/rooms/r6.jpg";

/* ================= Theme ================= */
const GOLD = "#C9A227";
const NAVY = "#06122E";

/* ================= Scroll Reveal Hook ================= */
function useReveal(threshold = 0.14) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-show");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return ref;
}

/* ================= Modal ================= */
function GalleryModal({ item, onClose }) {
  const backdropRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Prevent background scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  // Close on backdrop click
  const onBackdropClick = (e) => {
    if (e.target === backdropRef.current) onClose();
  };

  if (!item) return null;

  return (
    <div
      ref={backdropRef}
      onClick={onBackdropClick}
      className="fixed inset-0 z-[999] grid place-items-center bg-[#0E1A2B]/75 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#0E1A2B]/95 shadow-2xl animate-[popIn_.24s_ease-out]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <div
              className="font-luxury text-xl font-semibold truncate"
              style={{ color: GOLD }}
            >
              {item.title}
            </div>
            {item.subTitle ? (
              <div className="mt-1 text-xs text-white/60 truncate">
                {item.subTitle}
              </div>
            ) : null}
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-[#C9A227]/40 bg-[#C9A227]/10 px-4 py-2 text-sm font-semibold text-[#C9A227] hover:bg-[#C9A227]/15"
          >
            CLOSE ✕
          </button>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2">
          {/* Image */}
          <div className="relative bg-black/30">
            <div className="aspect-[16/10] w-full">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/10" />
          </div>

          {/* Description */}
          <div className="p-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="text-sm font-semibold text-white/90">
                Description
              </div>
              <p className="mt-3 text-sm leading-6 text-white/70">
                {item.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#C9A227] px-6 py-3 text-sm font-semibold text-[#06122E] hover:opacity-95"
              >
                WHATSAPP US
              </a>

              <button
                onClick={onClose}
                className="rounded-xl border border-[#C9A227]/40 bg-[#C9A227]/10 px-6 py-3 text-sm font-semibold text-[#C9A227] hover:bg-[#C9A227]/15"
              >
                BACK TO GALLERY
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes popIn {
          from { transform: translateY(18px) scale(.985); opacity: 0; filter: blur(8px); }
          to   { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }
        }
      `}</style>
    </div>
  );
}

/* ================= Gallery Card ================= */
function GalleryCard({ item, onClick, delayMs = 0 }) {
  const r = useReveal(0.18);

  return (
    <button
      ref={r}
      onClick={onClick}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={[
        "reveal group w-full overflow-hidden rounded-2xl text-left",
        "border border-white/10 bg-white/5 backdrop-blur-xl",
        "shadow-[0_18px_60px_rgba(0,0,0,0.45)]",
        "transition duration-700 ease-out will-change-transform will-change-opacity",
        "hover:-translate-y-1 hover:shadow-[0_26px_85px_rgba(0,0,0,0.55)] hover:border-white/15",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]/40",
      ].join(" ")}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className={[
            "h-full w-full object-cover",
            "transition duration-700 ease-out",
            "group-hover:scale-[1.07]",
          ].join(" ")}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/0 opacity-95" />
        <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-white/18 opacity-0 transition duration-700 group-hover:left-[130%] group-hover:opacity-100" />
      </div>

      <div className="p-4">
        <div className="text-sm font-semibold" style={{ color: GOLD }}>
          {item.title}
        </div>

        {item.subTitle ? (
          <div className="mt-1 text-xs text-white/70">{item.subTitle}</div>
        ) : null}

        <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white/80">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: GOLD }}
          />
          Click to view details
        </div>
      </div>
    </button>
  );
}

/* ================= Tabs ================= */
function TopTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "amenities", label: "Amenities" },
    { id: "2bed", label: "2 Bedroom" },
    { id: "3bed", label: "3 Bedroom" },
  ];

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-3">
        {tabs.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={[
                "rounded-xl px-5 py-2.5 text-sm font-semibold transition",
                "border backdrop-blur-xl",
                isActive
                  ? "border-[#C9A227]/60 bg-[#C9A227]/15 text-[#C9A227]"
                  : "border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]/40",
              ].join(" ")}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      
    </div>
  );
}

/* ================= Page ================= */
export default function Gallery() {
  const [active, setActive] = useState(null);
  const [activeTab, setActiveTab] = useState("amenities");

  // ✅ All items
  const items = useMemo(
    () => [
      // Amenities (g1-g10)
      {
        id: 1,
        group: "amenities",
        title: "24/7 Medical Centre with Ambulance Service",
        subTitle: "",
        image: g1,
        description:
          "A fully equipped medical facility operating round the clock, supported by an emergency ambulance service to ensure immediate healthcare assistance and resident safety at all times.",
      },
      {
        id: 2,
        group: "amenities",
        title: "Cafés and Refreshment Areas",
        subTitle: "",
        image: g2,
        description:
          "Well-designed café spaces offering residents and visitors a comfortable environment for relaxation, social interaction, and light dining.",
      },
      {
        id: 3,
        group: "amenities",
        title: "Mini Mart",
        subTitle: "",
        image: g3,
        description:
          "An in-house retail outlet providing daily essentials, groceries, and household necessities for convenient and quick access.",
      },
      {
        id: 4,
        group: "amenities",
        title: "Car Wash Facility",
        subTitle: "",
        image: g4,
        description:
          "A designated vehicle cleaning area offering professional car washing and maintenance services for residents.",
      },
      {
        id: 5,
        group: "amenities",
        title: "Two Infinity Swimming Pools",
        subTitle: "",
        image: g5,
        description:
          "Premium infinity-edge swimming pools designed for leisure, relaxation, and recreational activities with scenic views and luxury ambiance.",
      },
      {
        id: 6,
        group: "amenities",
        title: "Elders Care Centre",
        subTitle: "",
        image: g6,
        description:
          "A specialized care facility providing support services, wellness programs, and safe recreational environments for senior residents.",
      },
      {
        id: 7,
        group: "amenities",
        title: "Mini Theatre",
        subTitle: "",
        image: g7,
        description:
          "A dedicated entertainment space equipped with audiovisual systems for movie screenings, presentations, and private events.",
      },
      {
        id: 8,
        group: "amenities",
        title: "Day Care Centre",
        subTitle: "",
        image: g8,
        description:
          "A safe and professionally managed childcare facility designed to support working families and ensure quality care for children.",
      },
      {
        id: 9,
        group: "amenities",
        title: "Fully Equipped Gymnasium",
        subTitle: "",
        image: g9,
        description:
          "A modern fitness centre fitted with advanced exercise equipment, strength training machines, and cardio facilities to support residents’ health and wellness goals.",
      },
      {
        id: 10,
        group: "amenities",
        title: "Office Spaces",
        subTitle: "",
        image: g10,
        description:
          "Fully functional office or co-working spaces equipped with modern infrastructure to support professional and business activities.",
      },

      // 2 Bedroom (g11-g12)
      {
        id: 11,
        group: "2bed",
        title: "TWB-01B",
        subTitle: "",
        image: g11,
        description:
          "Comfortable living area, shared bathroom, efficient kitchen layout, Maid Room with maid washrooms and service entry.",
      },
      {
        id: 12,
        group: "2bed",
        title: "TWB-01A",
        subTitle: "",
        image: g12,
        description:
          "Comfortable living area, modern bedroom, modern living area, functional kitchen.",
      },

      // 3 Bedroom (g13-g16)
      {
        id: 13,
        group: "3bed",
        title: "THB-01C1",
        subTitle: "Lifestyle • Relax • Luxury Views",
        image: g13,
        description:
          "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms.",
      },
      {
        id: 14,
        group: "3bed",
        title: "THB-01C2",
        subTitle: "",
        image: g14,
        description:
          "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms.",
      },
      {
        id: 15,
        group: "3bed",
        title: "THB-01D",
        subTitle: "",
        image: g15,
        description:
          "Comfortable living area, shared bathroom, efficient kitchen layout, Maid Room with maid washrooms and service entry.",
      },
      {
        id: 16,
        group: "3bed",
        title: "THB-01C3",
        subTitle: "",
        image: g16,
        description:
          "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms.",
      },
    ],
    []
  );

  // ✅ Filter by selected tab
  const visibleItems = useMemo(() => {
    return items.filter((it) => it.group === activeTab);
  }, [items, activeTab]);

  // ✅ Close modal if switching tabs (optional but clean)
  useEffect(() => {
    setActive(null);
  }, [activeTab]);

  return (
    <div className="font-body">
      <section className="relative">
        {/* ✅ Luxury glows */}
        <div className="pointer-events-none absolute inset-x-0 -top-24 h-56 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute rounded-full blur-3xl" />

        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="page-intro">
            <h1
              className="font-luxury text-3xl font-semibold md:text-5xl"
              style={{ color: GOLD }}
            >
              Apartment Gallery
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
              Explore our premium apartments, interiors, and lifestyle spaces.
              Click any image to view the full description.
            </p>

            {/* ✅ Top 3 Buttons */}
            <TopTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-14">
          {/* Small heading for current tab */}
          <div className="mb-5 flex items-center justify-between">
            <div className="text-sm font-semibold text-white/80">
              Showing:{" "}
              <span style={{ color: GOLD }}>
                {activeTab === "amenities"
                  ? "Amenities"
                  : activeTab === "2bed"
                  ? "2 Bedroom"
                  : "3 Bedroom"}
              </span>
            </div>
            <div className="text-xs text-white/50">
              {visibleItems.length} items
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <GalleryCard
                key={item.id}
                item={item}
                delayMs={idx * 60}
                onClick={() => setActive(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {active && <GalleryModal item={active} onClose={() => setActive(null)} />}

      {/* ✅ Animations */}
      <style>{`
        /* Page intro */
        .page-intro {
          animation: pageIn .85s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes pageIn {
          from { transform: translateY(18px); opacity: 0; filter: blur(8px); }
          to   { transform: translateY(0); opacity: 1; filter: blur(0); }
        }

        /* Reveal cards */
        .reveal {
          opacity: 0;
          transform: translateY(22px) scale(.985);
          filter: blur(8px);
          transition: opacity .85s ease, transform .85s cubic-bezier(.22,1,.36,1), filter .85s ease;
          will-change: transform, opacity, filter;
        }
        .reveal-show {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0);
        }
      `}</style>
    </div>
  );
}
