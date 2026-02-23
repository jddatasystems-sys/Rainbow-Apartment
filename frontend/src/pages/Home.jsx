// src/pages/Home.jsx
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ShieldCheck,
  Building2,
  BellRing,
  Home as HomeIcon,
  Handshake,
  Dumbbell,
  Coffee,
  ShoppingBag,
  BookOpen,
  Film,
  ArrowRight,
  BadgeCheck,
  Sparkles,
  Clock,
  ChevronUp,
  X,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

import heroImg from "../assets/cover.png";
import aboutImg from "../assets/about.png";


// Services images
import s1 from "../assets/services/s1.jpeg";
import s2 from "../assets/services/s2.png";
import s3 from "../assets/services/s3.jpeg";
import s4 from "../assets/services/s4.jpeg";
import s5 from "../assets/services/s5.jpeg";
import s6 from "../assets/services/s6.png";
import s7 from "../assets/services/s7.jpeg";
import s8 from "../assets/services/s8.jpeg";
import s9 from "../assets/services/s9.jpeg";
import s10 from "../assets/services/s10.jpeg";

// Rooms images
import r1 from "../assets/rooms/r1.jpg";
import r2 from "../assets/rooms/r2.jpg";
import r3 from "../assets/rooms/r3.jpg";
import r4 from "../assets/rooms/r4.jpg";
import r5 from "../assets/rooms/r5.jpg";
import r6 from "../assets/rooms/r6.jpg";

// Booking section background
import bookingBg from "../assets/contact1.jpeg";

/* ------------------ Theme ------------------ */
const C = {
  navy: "#0b1b3a",
  gold: "#d7b46a",
  gold2: "#f1d58a",
};

/* ------------------ Reveal Hook ------------------ */
function useReveal(threshold = 0.15) {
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

/* ------------------ Count Up Hook ------------------ */
function useCountUp({ to = 243, durationMs = 1400, startWhen = true }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!startWhen) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, durationMs, startWhen]);

  return val;
}

/* ------------------ Small Helpers ------------------ */
function useWindowWidth() {
  const [w, setW] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
}

/* ------------------ Motion Variants ------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/* ------------------ BIG Counter Card (HERO) ------------------ */
function BigApartmentsCounter({ value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.8 }}
      className="mt-6 sm:mt-8 text-left"
    >
      <h2
        className="tracking-wide text-4xl sm:text-6xl md:text-7xl"
        style={{
          fontFamily: "'Cinzel', serif",
          color: C.gold2,
          letterSpacing: "0.05em",
        }}
      >
        {value}{" "}
        <span
          className="align-middle"
          style={{
            fontSize: "0.6em",
            color: "white",
            fontWeight: 400,
          }}
        >
          Apartments
        </span>
      </h2>
    </motion.div>
  );
}

/* ------------------ Service Card ------------------ */
function ServiceCard({ icon: Icon, title, desc, img, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className={[
        "group relative transition-all duration-500",
        isActive ? "scale-[1.04]" : "scale-100",
      ].join(" ")}
    >
      {/* IMAGE */}
      <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
        <motion.img
          src={img}
          alt={title}
          className="h-52 sm:h-56 w-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7 }}
        />
      </div>

      {/* CONTENT */}
      <div className="mt-5 sm:mt-6">
        <div className="flex items-center gap-3">
          <Icon className="h-6 w-6 text-[#C9A227]" />
          <h3 className="font-serif text-lg sm:text-xl text-[#C9A227] tracking-wide">
            {title}
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-white">{desc}</p>

        <div className="mt-4 h-[2px] w-0 bg-[#C9A227] transition-all duration-500 group-hover:w-16" />
      </div>
    </motion.div>
  );
}

/* ------------------ Auto Moving Services Row (MOBILE FIX) ------------------
   ✅ mobile shows 1 card, tablet 2, desktop 3
   ✅ width is 100%, no overflow cut
*/
function ServicesAutoRow({ services, speedMs = 2400 }) {
  const width = useWindowWidth();
  const n = services.length;
  const list = useMemo(() => [...services, ...services], [services]);

  const visible = width < 640 ? 1 : width < 1024 ? 2 : 3;
  const GAP = width < 640 ? 14 : width < 1024 ? 20 : 28;

  // ✅ wrapper width is ALWAYS responsive
  const WRAP_W = width < 640 ? Math.min(width - 40, 420) : width < 1024 ? 760 : 1120;

  const CARD_W = Math.floor((WRAP_W - GAP * (visible - 1)) / visible);

  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setInstant(false);
      setIndex((i) => i + 1);
    }, speedMs);
    return () => clearInterval(t);
  }, [speedMs]);

  useEffect(() => {
    if (index === n) {
      const id = requestAnimationFrame(() => {
        setInstant(true);
        setIndex(0);
      });
      return () => cancelAnimationFrame(id);
    }
  }, [index, n]);

  const active = (index + 1) % n;
  const x = -index * (CARD_W + GAP);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#d7b46a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-[#0b1b3a]/10 blur-3xl" />

      <div className="mx-auto overflow-hidden" style={{ width: `min(100%, ${WRAP_W}px)` }}>
        <motion.div
          className="flex"
          style={{ gap: `${GAP}px` }}
          animate={{ x }}
          transition={
            instant
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 22, mass: 0.8 }
          }
        >
          {list.map((s, i) => (
            <div
              key={`${s.title}-${i}`}
              style={{ width: `${CARD_W}px`, flex: `0 0 ${CARD_W}px` }}
            >
              <ServiceCard {...s} isActive={s._idx === active} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2">
        {services.map((_, i) => (
          <div
            key={i}
            className={
              i === active
                ? "h-2 w-2 rounded-full bg-[#d7b46a]"
                : "h-2 w-2 rounded-full bg-white/15"
            }
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------ Rooms Card ------------------ */
function RoomImgCard({ img }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group overflow-hidden rounded-2xl border border-[#d7b46a]/25 bg-white/60 shadow-[0_10px_34px_rgba(0,0,0,0.08)]"
    >
      <motion.img
        src={img}
        alt="Room"
        className="h-52 sm:h-56 w-full object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      />
    </motion.div>
  );
}

/* ------------------ Scroll To Top Button ------------------ */
function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = useCallback(
    () => window.scrollTo({ top: 0, behavior: "smooth" }),
    []
  );

  return (
    <motion.button
      type="button"
      onClick={goTop}
      initial={{ opacity: 0, y: 18, scale: 0.9 }}
      animate={
        show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.9 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#0b1b3a]/85 text-white shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#d7b46a]/60"
      aria-label="Scroll to top"
      title="Back to top"
    >
      <ChevronUp className="h-5 w-5 text-[#f1d58a]" />
    </motion.button>
  );
}

/* ------------------ Rooms Popup Modal (MOBILE FIX) ------------------
   ✅ full width on mobile, smaller paddings, better max-height, safe scroll
*/
function RoomsModal({ open, onClose, title, rooms }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.button
            type="button"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close modal backdrop"
          />

          <motion.div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-white/90 shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 bg-[#d7b46a]" />
                <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-[#0b1b3a]">
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl border border-[#d7b46a]/35 bg-white/70 px-3 py-2 sm:px-4 text-sm font-semibold text-[#0b1b3a] shadow hover:brightness-105"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            <div className="max-h-[78vh] sm:max-h-[72vh] overflow-auto p-4 sm:p-6">
              <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {rooms.map((r) => (
                  <div key={r.label} className="flex flex-col gap-2">
                    <div className="overflow-hidden rounded-2xl border border-[#d7b46a]/25 bg-white/60 shadow-[0_10px_34px_rgba(0,0,0,0.08)]">
                      <img
                        src={r.img}
                        alt={r.label}
                        className="h-48 sm:h-56 w-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <h4 className="text-center font-medium text-[#0b1b3a]">
                      {r.label}
                    </h4>

                    {r.desc ? (
                      <p className="px-2 text-center text-sm leading-relaxed text-[#0b1b3a]/70">
                        {r.desc}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function HomePage() {
  const heroRef = useReveal(0.1);
  const aboutRef = useReveal(0.12);
  const roomsRef = useReveal(0.12);

  const [countStart, setCountStart] = useState(false);

  // ✅ Popup modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null); // "2B" | "3B" | null

  const heroWrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroWrapRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.15]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCountStart(true);
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [heroRef]);

  const apartments = useCountUp({
    to: 243,
    durationMs: 2000,
    startWhen: countStart,
  });

  const services = useMemo(
    () => [
      {
        _idx: 0,
        icon: BellRing,
        title: "24/7 Medical Center",
        desc: "A fully equipped medical facility operating round the clock, supported by an emergency ambulance service.",
        img: s1,
      },
      {
        _idx: 1,
        icon: Coffee,
        title: "Elders Care Centre",
        desc: "A specialized care facility providing support services and wellness programs for seniors.",
        img: s6,
      },
      {
        _idx: 2,
        icon: BookOpen,
        title: "Day Care Centre",
        desc: "A safe and professionally managed childcare facility designed to support families.",
        img: s8,
      },
      {
        _idx: 3,
        icon: HomeIcon,
        title: "Cafes and Refreshment Areas",
        desc: "Well-designed café spaces offering residents and visitors a comfortable environment.",
        img: s2,
      },
      {
        _idx: 4,
        icon: Handshake,
        title: "Mini Mart",
        desc: "An in-house retail outlet providing daily essentials, groceries, and household necessities.",
        img: s3,
      },
      {
        _idx: 5,
        icon: Building2,
        title: "Office space",
        desc: "Fully functional office or co-working spaces equipped with modern infrastructure.",
        img: s10,
      },
      {
        _idx: 6,
        icon: Film,
        title: "Fully Equipped Gymnasium",
        desc: "A modern fitness centre fitted with advanced exercise equipment for residents.",
        img: s9,
      },
      {
        _idx: 7,
        icon: ShoppingBag,
        title: "Mini Theatre",
        desc: "A dedicated entertainment space equipped with audiovisual systems for movie screenings.",
        img: s7,
      },
      {
        _idx: 8,
        icon: ShieldCheck,
        title: "Car Wash Facility",
        desc: "A designated vehicle cleaning area offering professional car washing and maintenance.",
        img: s4,
      },
      {
        _idx: 9,
        icon: Dumbbell,
        title: "Two Infinity Swimming Pools",
        desc: "Premium infinity-edge swimming pools designed for leisure and recreational activities.",
        img: s5,
      },
    ],
    []
  );

  const openModal2B = useCallback(() => {
    setModalType("2B");
    setModalOpen(true);
  }, []);

  const openModal3B = useCallback(() => {
    setModalType("3B");
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setTimeout(() => setModalType(null), 250);
  }, []);

  const modalTitle =
    modalType === "2B" ? "2 Bedroom" : modalType === "3B" ? "3 Bedroom" : "";

  const modalRooms =
    modalType === "2B"
      ? [
          {
            img: r1,
            label: "TWB-A",
            desc: "Comfortable living area, shared bathroom, efficient kitchen layout, Maid Room with maid washrooms and service entry",
          },
          {
            img: r2,
            label: "TWB-B",
            desc: "Comfortable living area, modern bedroom, modern living area, functional kitchen",
          },
        ]
      : modalType === "3B"
      ? [
          {
            img: r3,
            label: "THB-C1",
            desc: "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms",
          },
          {
            img: r4,
            label: "THB-C2",
            desc: "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms",
          },
          {
            img: r5,
            label: "THB-C3",
            desc: "Spacious living & dining, master bedroom, multiple bathrooms, functional kitchen, balcony, Maid Room with maid washrooms.",
          },
          {
            img: r6,
            label: "THB-D",
            desc: "Comfortable living area, shared bathroom, efficient kitchen layout, Maid Room with maid washrooms and service entry",
          },
        ]
      : [];

  return (
    <main className="relative">
      {/* ===================== HERO ===================== */}
      <section ref={heroRef} className="relative overflow-hidden" aria-label="Hero">
        <div
          ref={heroWrapRef}
          className="relative h-[520px] sm:h-[640px] md:h-[800px] w-full"
        >
          <motion.img
            src={heroImg}
            alt="Luxury Apartment"
            className="h-full w-full object-cover object-top"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            style={{ y: heroY }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#081a3a]/90 via-[#081a3a]/55 to-transparent" />

          <motion.div
            className="pointer-events-none absolute -left-16 top-24 h-56 w-56 bg-[#d7b46a]/25 blur-3xl"
            style={{ opacity: glowOpacity }}
            animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="pointer-events-none absolute right-10 bottom-20 h-64 w-64 bg-[#0b1b3a]/25 blur-3xl"
            style={{ opacity: glowOpacity }}
            animate={{ y: [0, 12, 0], x: [0, -10, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="absolute inset-0">
            <div className="mx-auto flex h-full max-w-7xl items-center px-4 sm:px-5 md:px-8">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: -18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3 sm:px-4 py-2 text-[11px] sm:text-xs tracking-[0.22em] text-white/80 backdrop-blur rounded-none"
                >
                  <span className="h-2 w-2 bg-[#f1d58a]" />
                  PREMIUM RESIDENCES
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0 }}
                  className="mt-5 sm:mt-6 font-serif text-3xl sm:text-5xl md:text-6xl leading-tight text-white"
                >
                  Experience Luxury Living
                  <br />
                  <span className="text-[#f1d58a]">in</span>{" "}
                  <span className="italic text-[#f1d58a]">Ratmalana</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.8 }}
                  className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/80"
                >
                  Your dream home awaits in the heart of the city.
                </motion.p>

                <BigApartmentsCounter value={apartments} />

                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
                >
                  <a
                    href="/inquiries"
                    className="w-full sm:w-auto text-center px-6 py-3 bg-[#d7b46a] text-sm font-semibold text-[#0b1b3a] shadow transition hover:brightness-95 hover:scale-[1.02] rounded-none"
                  >
                    Inquire Now
                  </a>

                  <a
                 
                    download="Luxury-Apartments-Brochure.pdf"
                    className="w-full sm:w-auto text-center px-6 py-3 border border-white/25 bg-white/10 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15 hover:scale-[1.02] rounded-none"
                  >
                    E-Brochure
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="pointer-events-none absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 border border-white/15 bg-white/10 px-4 py-2 text-[11px] sm:text-xs tracking-[0.18em] text-white/70 backdrop-blur rounded-none"
            >
              <span className="h-2 w-2 bg-[#f1d58a]" />
              SCROLL
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===================== ABOUT TITLE ===================== */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#C9A227]">
              About Us
            </h2>
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
          </div>
        </div>
      </section>

      {/* ===================== ABOUT IMAGE CARD ===================== */}
      <section ref={aboutRef} className="reveal pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#d7b46a]/30 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <div className="relative h-[520px] sm:h-[520px] md:h-[420px] w-full overflow-hidden">
              <motion.img
                src={aboutImg}
                alt="About"
                className="h-full w-full object-cover object-center"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                viewport={{ once: true }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3a]/85 via-[#0b1b3a]/55 to-transparent" />
              <div className="absolute inset-0 flex items-center">
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="px-5 sm:px-6 py-6 md:px-12"
                >
                  <h3 className="max-w-xl font-serif text-xl sm:text-3xl text-[#f1d58a]">
                    Creating Exceptional
                    <br />
                    Living Experiences
                  </h3>

                  <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#f1d58a]/90">
                    Discover the ultimate in comfort and elegance.
                  </p>

                  <motion.a
                    href="/about"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0b1b3a]/80 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-[#0b1b3a]"
                  >
                    Learn More
                  </motion.a>
                </motion.div>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-[#d7b46a]/35" />
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#C9A227]">
              Why Choose Us
            </h2>
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                title: "A Legacy of Trust",
                desc:
                  "Nowanest Properties is built on the proven heritage of the Nawaloka Group, one of Sri Lanka’s most respected names, ensuring long-term reliability, transparency, and confidence in every development.",
              },
              {
                title: "Integrated Lifestyle Expertise",
                desc:
                  "Our developments go beyond residences. We thoughtfully integrate healthcare, wellness, sustainability, and modern urban living to create holistic lifestyle destinations designed for elevated everyday living.",
              },
              {
                title: "Engineering Excellence",
                desc:
                  "Backed by the technical strength and delivery standards of Nawaloka Construction, every project reflects uncompromising quality, precision, and durability.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="relative overflow-hidden p-6 rounded-2xl border border-[#d7b46a]/35 bg-white/10 backdrop-blur-sm hover:shadow-[0_20px_50px_rgba(215,180,106,0.22)] hover:-translate-y-1 transition-all cursor-pointer"
              >
                <motion.div
                  className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[#d7b46a]/15 blur-3xl"
                  animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
                <h4 className="relative text-lg font-semibold text-[#C9A227] mb-3">
                  {item.title}
                </h4>
                <p className="relative text-sm text-white/80 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== AMENITIES & SERVICES TITLE ===================== */}
      <section className="pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#C9A227]">
              Amenities & Services
            </h2>
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
          </div>
        </div>
      </section>

      {/* ===================== SERVICES AUTO ROW ========================== */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <ServicesAutoRow services={services} speedMs={2400} />
        </div>
      </section>

      {/* ===================== OUR HomeSphere ===================== */}
      <section ref={roomsRef} className="reveal pb-14 sm:pb-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
    <div className="flex items-center gap-4">
      <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
      <h2 className="font-serif text-2xl sm:text-3xl text-[#C9A227]">
        Our HomeSphere
      </h2>
      <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
    </div>

    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-8 grid gap-5 sm:grid-cols-2"
    >
      <motion.div variants={fadeUp}>
        <Link to="/gallery" className="flex flex-col gap-2">
          <RoomImgCard img={r1} />
          
        </Link>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Link to="/gallery" className="flex flex-col gap-2">
          <RoomImgCard img={r4} />
         
        </Link>
      </motion.div>
    </motion.div>

    <div className="mt-10 flex justify-center">
      <Link
        to="/gallery"
        className="inline-flex items-center gap-2 rounded-xl bg-[#0b1b3a] px-7 py-3 text-sm font-semibold text-white shadow hover:brightness-110"
      >
        See More <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
</section>




 {/* <section className="pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#C9A227]">
              Private Viewings
            </h2>
            <div className="h-[2px] flex-1 bg-[#d7b46a]/60" />
          </div>
        </div>
      </section> */}


      {/* ================= BOOK A PRIVATE VIEWING ================= */}
    

      {/* ✅ Rooms Popup (Centered) */}
      <RoomsModal
        open={modalOpen}
        onClose={closeModal}
        title={modalTitle}
        rooms={modalRooms}
      />

      {/* ✅ Scroll-To-Top Arrow Button */}
      <ScrollToTopButton />

      {/* ------------------ Styles ------------------ */}
      <style>{`
        .reveal { opacity: 0; transform: translateY(16px); transition: all .8s ease; }
        .reveal.reveal-show { opacity: 1; transform: translateY(0); }
        .font-serif { font-family: ui-serif, Georgia, "Times New Roman", Times, serif; }
      `}</style>
    </main>
  );
}
