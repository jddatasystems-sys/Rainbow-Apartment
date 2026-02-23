// src/pages/FloorPlans.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

// ===================== FLOOR PLAN IMAGES =====================
// Level 3 (Type 1 - Type 6)
import f1 from "../assets/floors/f1.jpg";
import f2 from "../assets/floors/f2.jpg";
import f3 from "../assets/floors/f3.png";
import f4 from "../assets/floors/f4.png";
import f5 from "../assets/floors/f5.png";
import f6 from "../assets/floors/f6.png";

// Level 4-9 (Type 1 - Type 6)
import f7 from "../assets/floors/f7.png";
import f8 from "../assets/floors/f8.png";
import f9 from "../assets/floors/f9.png";
import f10 from "../assets/floors/f10.png";
import f11 from "../assets/floors/f11.png";
import f12 from "../assets/floors/f12.png";

// Project cover images
import pCover1 from "../assets/app/f7.jpg";
import pCover2 from "../assets/app/f8.jpg";
import pCover3 from "../assets/app/f9.jpg";

/* ================= Theme ================= */
const GOLD = "#C9A227";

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

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

/* ================= DATA ================= */
const PROJECTS = [
  {
    id: "rathmalana",
    title: "Rainbow Apartments Rathmalana",
    status: "Ongoing",
    cover: pCover1,
  },
  {
    id: "rajagiriya",
    title: "Rainbow Apartments Rajagiriya",
    status: "Coming soon",
    cover: pCover2,
  },
  {
    id: "colombo7",
    title: "Rainbow Apartments Colombo 7",
    status: "Coming soon",
    cover: pCover3,
  },
];

// ✅ Left side: ONLY 2 rows (Level 3, Level 4-9)
// ✅ Top of image: Types (Type 1 - Type 6)
const LEVELS = [
  {
    id: "L3",
    label: "Level 3",
    types: [
      { id: "T1", label: "Type 1", image: f1 },
      { id: "T2", label: "Type 2", image: f2 },
      { id: "T3", label: "Type 3", image: f3 },
      { id: "T4", label: "Type 4", image: f4 },
      { id: "T5", label: "Type 5", image: f5 },
      { id: "T6", label: "Type 6", image: f6 },
    ],
  },
  {
    id: "L49",
    label: "Level 4 - 9",
    types: [
      { id: "T1", label: "Type 1", image: f7 },
      { id: "T2", label: "Type 2", image: f8 },
      { id: "T3", label: "Type 3", image: f9 },
      { id: "T4", label: "Type 4", image: f10 },
      { id: "T5", label: "Type 5", image: f11 },
      { id: "T6", label: "Type 6", image: f12 },
    ],
  },
];

export default function FloorPlans() {
  const pageRef = useReveal(0.12);
  const detailsRef = useRef(null);

  const levels = useMemo(() => LEVELS, []);

  const [activeProjectId, setActiveProjectId] = useState(null);

  // Default Level + Type
  const [activeLevelId, setActiveLevelId] = useState(levels[0]?.id || "L3");
  const [activeTypeId, setActiveTypeId] = useState(
    levels[0]?.types?.[0]?.id || "T1"
  );

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) || null,
    [activeProjectId]
  );

  const isRathmalana = activeProject?.id === "rathmalana";

  const activeLevel = useMemo(
    () => levels.find((l) => l.id === activeLevelId) || levels[0],
    [levels, activeLevelId]
  );

  const activeType = useMemo(() => {
    const t = activeLevel?.types?.find((x) => x.id === activeTypeId);
    return t || activeLevel?.types?.[0] || null;
  }, [activeLevel, activeTypeId]);

  const rathmalanaDescription =
    "Rainbow Apartments Rathmalana is currently under development with modern finishes and a premium living experience. Explore the floor plans below to view available layouts and space planning.";

  const RATHMALANA_MAP_EMBED =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15062.885478014403!2d79.86395244354557!3d6.8008191143799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae245001b88830d%3A0x3ebc50bc20b9c894!2sRainbow%20Apartments!5e1!3m2!1sen!2slk!4v1771518426945!5m2!1sen!2slk";

  function handleProjectClick(projectId) {
    setActiveProjectId(projectId);

    if (projectId === "rathmalana") {
      const defaultLevel = levels[0];
      setActiveLevelId(defaultLevel?.id || "L3");
      setActiveTypeId(defaultLevel?.types?.[0]?.id || "T1");
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50);
    });
  }

  function handleLevelChange(levelId) {
    setActiveLevelId(levelId);
    const nextLevel = levels.find((l) => l.id === levelId) || levels[0];
    setActiveTypeId(nextLevel?.types?.[0]?.id || "T1");
  }

  return (
    <div className="font-body min-h-screen text-white overflow-x-hidden">
      <section className="relative overflow-hidden">
        {/* Luxury background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 -top-28 h-64 bg-gradient-to-b from-[#C9A227]/12 to-transparent blur-3xl" />
          <div className="absolute -right-56 top-64 h-[620px] w-[620px] rounded-full bg-[#C9A227]/8 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.08]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 md:py-12">
          {/* Header */}
          <div ref={pageRef} className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75 backdrop-blur-xl">
              <Sparkles size={14} style={{ color: GOLD }} />
              Premium Apartment Projects
            </div>

            <h1
              className="mt-4 font-luxury text-3xl font-semibold md:text-5xl"
              style={{ color: GOLD }}
            >
              Rainbow Apartments
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 md:text-base">
              Select a project to view details and floor plans.
            </p>
          </div>

          {/* ================= TOP: 3 PROJECT IMAGES ================= */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((p) => {
              const active = p.id === activeProjectId;
              const comingSoon = p.status.toLowerCase().includes("coming");
              return (
                <button
                  key={p.id}
                  onClick={() => handleProjectClick(p.id)}
                  className={cx(
                    "group relative overflow-hidden rounded-3xl border text-left transition duration-300 focus:outline-none",
                    active
                      ? "border-[#C9A227]/45 shadow-[0_22px_90px_rgba(0,0,0,0.55)]"
                      : "border-white/10 hover:border-white/20"
                  )}
                >
                  <div className="aspect-[16/10] w-full bg-black/20">
                    <img
                      src={p.cover}
                      alt={`${p.title} cover`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs tracking-[0.22em] text-white/70">
                          PROJECT
                        </div>
                        <div
                          className="mt-1 truncate font-serif text-lg sm:text-xl"
                          style={{ color: GOLD }}
                        >
                          {p.title}
                        </div>
                      </div>

                      <span
                        className={cx(
                          "shrink-0 rounded-full border px-3 py-1 text-xs",
                          comingSoon
                            ? "border-white/15 bg-white/10 text-white/75"
                            : "border-[#C9A227]/35 bg-[#C9A227]/12 text-[#C9A227]"
                        )}
                      >
                        {p.status}
                      </span>
                    </div>
                  </div>

                  {active ? (
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-[#C9A227]/40" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* ================= DETAILS SECTION ================= */}
          {activeProject ? (
            <div ref={detailsRef} className="mt-12">
              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_22px_90px_rgba(0,0,0,0.50)] overflow-hidden">
                <div className="p-6 md:p-8">
                  {/* Heading */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs tracking-[0.22em] text-white/55">
                        SELECTED PROJECT
                      </div>
                      <h2
                        className="mt-1 truncate font-serif text-2xl md:text-3xl"
                        style={{ color: GOLD }}
                      >
                        {activeProject.title}
                      </h2>
                    </div>

                    <span
                      className={cx(
                        "rounded-full border px-3 py-1 text-xs",
                        activeProject.status.toLowerCase().includes("coming")
                          ? "border-white/15 bg-white/10 text-white/75"
                          : "border-[#C9A227]/35 bg-[#C9A227]/12 text-[#C9A227]"
                      )}
                    >
                      {activeProject.status}
                    </span>
                  </div>

                  {/* Overview + Map/Image */}
                  <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-center">
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5 md:p-6">
                      <div
                        className="text-sm font-semibold"
                        style={{ color: GOLD }}
                      >
                        Overview
                      </div>

                      <p className="mt-3 text-sm leading-6 text-white/70 md:text-base">
                        {activeProject.id === "rathmalana"
                          ? rathmalanaDescription
                          : "This project is coming soon. Details and floor plans will be available once the development phase begins."}
                      </p>

                      {activeProject.id === "rathmalana" ? (
                        <div className="mt-4 text-xs text-white/55">
                          Location: Explore the map on the right.
                        </div>
                      ) : (
                        <div className="mt-4 text-xs text-white/55">
                          Tip: Click “Rathmalana (Ongoing)” to view current floor
                          plans.
                        </div>
                      )}
                    </div>

                    <div className="relative rounded-3xl border border-white/10 overflow-hidden bg-[#0E1A2B]/35 shadow-[0_22px_90px_rgba(0,0,0,0.45)]">
                      <div className="aspect-[16/10] w-full bg-black/20">
                        {activeProject.id === "rathmalana" ? (
                          <iframe
                            title="Rainbow Apartments Rathmalana Location"
                            src={RATHMALANA_MAP_EMBED}
                            className="h-full w-full"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        ) : (
                          <img
                            src={activeProject.cover}
                            alt={`${activeProject.title} image`}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        )}
                      </div>

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/10" />
                    </div>
                  </div>

                  {/* ================= FLOOR PLANS (ONLY RATHMALANA) ================= */}
                  {isRathmalana ? (
                    <div className="mt-10">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs tracking-[0.22em] text-white/55">
                            CURRENT FLOOR PLANS
                          </div>
                          <div
                            className="mt-1 font-serif text-xl md:text-2xl"
                            style={{ color: GOLD }}
                          >
                            Floor Plans
                          </div>
                        </div>

                        <div className="hidden sm:inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                          Select level & type
                        </div>
                      </div>

                      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
                        {/* LEFT: ONLY LEVELS (2 rows) */}
                        <aside className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_22px_90px_rgba(0,0,0,0.55)] overflow-hidden order-2 lg:order-1">
                          <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-white/10">
                            <div
                              className="text-sm font-semibold"
                              style={{ color: GOLD }}
                            >
                              Levels
                            </div>
                            <div className="mt-1 text-xs text-white/60">
                              Choose level
                            </div>
                          </div>

                          <div className="p-3">
                            <div className="space-y-2">
                              {levels.map((lvl) => {
                                const active = lvl.id === activeLevelId;
                                return (
                                  <button
                                    key={lvl.id}
                                    onClick={() => handleLevelChange(lvl.id)}
                                    className={cx(
                                      "w-full rounded-2xl px-4 py-4 text-left border transition",
                                      active
                                        ? "border-[#C9A227]/40 bg-[#C9A227]/15 text-[#C9A227]"
                                        : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                                    )}
                                  >
                                    <div className="font-semibold">
                                      {lvl.label}
                                    </div>
                                    <div className="mt-1 text-xs text-white/60">
                                      Tap to view Types
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </aside>

                        {/* RIGHT: TYPES ON TOP + IMAGE BELOW */}
                        <div className="min-w-0 order-1 lg:order-2">
                          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_22px_90px_rgba(0,0,0,0.50)] overflow-hidden">
                            <div className="p-3 sm:p-4 md:p-6">
                              {/* ✅ TYPES (TOP of image) */}
                              <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-3">
                                  <div className="min-w-0">
                                    <div className="text-xs tracking-[0.22em] text-white/55">
                                      SELECTED LEVEL
                                    </div>
                                    <div
                                      className="truncate font-serif text-lg sm:text-xl"
                                      style={{ color: GOLD }}
                                    >
                                      {activeLevel?.label}
                                    </div>
                                  </div>

                                  <div className="hidden sm:inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                                    Choose Type
                                  </div>
                                </div>

                                {/* Mobile: scroll types */}
                                <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 floor-scroll">
                                  {activeLevel?.types?.map((t) => {
                                    const active = t.id === activeTypeId;
                                    return (
                                      <button
                                        key={t.id}
                                        onClick={() => setActiveTypeId(t.id)}
                                        className={cx(
                                          "shrink-0 rounded-full px-4 py-2 text-sm border transition whitespace-nowrap",
                                          active
                                            ? "border-[#C9A227]/40 bg-[#C9A227]/15 text-[#C9A227]"
                                            : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                                        )}
                                      >
                                        {t.label}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Desktop: types row */}
                                <div className="hidden lg:flex flex-wrap gap-2">
                                  {activeLevel?.types?.map((t) => {
                                    const active = t.id === activeTypeId;
                                    return (
                                      <button
                                        key={t.id}
                                        onClick={() => setActiveTypeId(t.id)}
                                        className={cx(
                                          "rounded-full px-4 py-2 text-sm border transition",
                                          active
                                            ? "border-[#C9A227]/40 bg-[#C9A227]/15 text-[#C9A227]"
                                            : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"
                                        )}
                                      >
                                        {t.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* ✅ IMAGE VIEWER */}
                              <div className="mt-4 rounded-3xl border border-white/10 overflow-hidden bg-[#0E1A2B]/35 shadow-[0_22px_90px_rgba(0,0,0,0.45)]">
                                <div className="relative">
                                  <div className="aspect-[4/3] sm:aspect-[16/9] w-full bg-black/20 grid place-items-center">
                                    {activeType?.image ? (
                                      <img
                                        src={activeType.image}
                                        alt={`${activeLevel?.label} ${activeType?.label}`}
                                        className="h-full w-full object-contain"
                                        loading="lazy"
                                      />
                                    ) : (
                                      <div className="px-8 text-center">
                                        <div
                                          className="text-sm font-semibold"
                                          style={{ color: GOLD }}
                                        >
                                          No image linked
                                        </div>
                                        <div className="mt-2 text-xs text-white/60">
                                          Add your images for this level/type.
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/10" />
                                </div>
                              </div>

                              <div className="mt-3 lg:hidden text-center text-xs text-white/55">
                                Swipe Type buttons left/right to choose.
                              </div>
                            </div>
                          </div>

                          <div className="mt-6 text-center text-xs text-white/45">
                            © {new Date().getFullYear()} Rainbow Apartments. All
                            Rights Reserved.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Animations + Mobile Scrollbar cleanup */}
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(18px) scale(.985);
          filter: blur(10px);
          transition: opacity .9s ease,
                      transform .9s cubic-bezier(.22,1,.36,1),
                      filter .9s ease;
          will-change: transform, opacity, filter;
        }
        .reveal-show {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0);
        }
        .floor-scroll { scrollbar-width: none; }
        .floor-scroll::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
