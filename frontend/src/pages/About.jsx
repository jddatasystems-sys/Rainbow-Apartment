// src/pages/About.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

import aboutHero from "../assets/about.png";
import chairmanImg from "../assets/chairman1.jpeg";

import {
  Sparkles,
  ShieldCheck,
  Landmark,
  Layers,
  Building2,
  Leaf,
  TrendingUp,
  Gem,
  Target,
  Eye,
  ChevronUp,
} from "lucide-react";

/* =========================================================
   ✅ Mobile performance fix:
   - Shared IntersectionObserver pool
   ========================================================= */

const __observerPool = new Map(); // key: threshold -> IntersectionObserver

function getSharedObserver(threshold = 0.12) {
  const key = String(threshold);
  if (__observerPool.has(key)) return __observerPool.get(key);

  const obs = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("reveal-show");
          obs.unobserve(e.target);
        }
      }
    },
    {
      threshold,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  __observerPool.set(key, obs);
  return obs;
}

/* ------------------ Scroll Reveal Hook (shared observer) ------------------ */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      el.classList.add("reveal-show");
      return;
    }

    const obs = getSharedObserver(threshold);
    obs.observe(el);

    return () => {
      try {
        obs.unobserve(el);
      } catch {
        // ignore
      }
    };
  }, [threshold]);

  return ref;
}

/* ------------------ Scroll To Top Floating Button (throttled) ------------------ */
function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        setShow(window.scrollY > 450);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <button
      type="button"
      onClick={goTop}
      className={[
        "fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full",
        "border border-white/20 bg-[#0b1b3a]/85 text-white",
        "shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-md",
        "transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#d7b46a]/60",
        "touch-manipulation",
        show
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none",
      ].join(" ")}
      aria-label="Scroll to top"
      title="Back to top"
    >
      <ChevronUp className="h-5 w-5 text-[#f1d58a]" />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[#d7b46a]/25" />
    </button>
  );
}

/* ------------------ Components ------------------ */
const SectionTitle = ({ title, subtitle }) => {
  const r = useReveal();
  return (
    <div ref={r} className="reveal text-center px-2">
      <h2 className="font-luxury text-3xl md:text-4xl text-brandGold">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 mx-auto max-w-3xl text-sm md:text-base text-white/85">
          {subtitle}
        </p>
      )}

      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="h-px w-16 sm:w-24 bg-brandGold/25" />
        <div className="h-2 w-2 rounded-full bg-brandGold/70" />
        <div className="h-px w-16 sm:w-24 bg-brandGold/25" />
      </div>
    </div>
  );
};

const GlassCard = ({ title, children, delay = "" }) => {
  const r = useReveal();
  return (
    <div
      ref={r}
      className={`reveal ${delay} rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-soft`}
    >
      <h3 className="font-luxury text-2xl sm:text-3xl text-brandGold">
        {title}
      </h3>

      <div className="mt-4 text-sm leading-7 text-white/85 break-words">
        {children}
      </div>
    </div>
  );
};

const WhyCard = ({ icon: Icon, title, desc, delay = "" }) => {
  const r = useReveal();
  return (
    <div
      ref={r}
      className={`reveal ${delay} rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft hover:bg-white/[0.07] transition`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full border border-brandGold/30 bg-brandGold/10">
          <Icon className="text-brandGold" size={20} />
        </div>
        <div className="font-semibold text-brandGold">{title}</div>
      </div>

      <p className="text-sm leading-6 text-white/85 break-words">{desc}</p>
    </div>
  );
};

const BulletRow = ({ icon: Icon, title, desc, delay = "" }) => {
  const r = useReveal();
  return (
    <div
      ref={r}
      className={`reveal ${delay} flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft`}
    >
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brandGold/30 bg-brandGold/10">
        <Icon className="text-brandGold" size={20} />
      </div>

      <div className="min-w-0">
        <div className="font-semibold text-brandGold break-words">{title}</div>
        <p className="mt-2 text-sm leading-6 text-white/85 break-words">
          {desc}
        </p>
      </div>
    </div>
  );
};

/* ✅ NEW: Director Board block (border part) */
const DirectorBoard = () => {
  const r = useReveal();

  return (
    <div ref={r} className="reveal">
      <div className="rounded-3xl border border-brandGold/35 bg-white/5 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.22)] overflow-hidden">
        {/* Top strip */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-white/10 bg-gradient-to-r from-brandGold/10 via-white/[0.04] to-brandGold/10">
          <div>
            <h3 className="font-luxury text-2xl sm:text-3xl text-brandGold">
             Directorate
            </h3>
            {/* <p className="mt-1 text-xs sm:text-sm text-white/70">
              Leadership anchored in trust, governance, and long-term vision.
            </p> */}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brandGold/70" />
            <span className="text-[11px] tracking-[0.22em] text-white/60 uppercase">
              NovaNest Properties
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 py-6 sm:py-7">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Chairman */}
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-6">
              <div className="text-[11px] tracking-[0.24em] text-white/55 uppercase">
                Chairman
              </div>
              <div className="mt-2 text-lg sm:text-xl font-semibold text-white">
                Dr. Jayantha Dharmadasa
              </div>
              <div className="mt-3 h-px w-full bg-white/10" />
              {/* <p className="mt-3 text-sm text-white/75 leading-6">
                Strategic direction & stewardship of the NovaNest vision.
              </p> */}
            </div>

            {/* Director 1 */}
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-6">
              <div className="text-[11px] tracking-[0.24em] text-white/55 uppercase">
                Director
              </div>
              <div className="mt-2 text-lg sm:text-xl font-semibold text-white">
                Mr. Anisha Dharmadasa
              </div>
              <div className="mt-3 h-px w-full bg-white/10" />
              {/* <p className="mt-3 text-sm text-white/75 leading-6">
                Governance, growth initiatives, and stakeholder alignment.
              </p> */}
            </div>

            {/* Director 2 */}
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-6">
              <div className="text-[11px] tracking-[0.24em] text-white/55 uppercase">
                Director
              </div>
              <div className="mt-2 text-lg sm:text-xl font-semibold text-white">
                Ms. Ashani Givanthi Dharmadasa
              </div>
              <div className="mt-3 h-px w-full bg-white/10" />
              {/* <p className="mt-3 text-sm text-white/75 leading-6">
                Oversight of standards, brand integrity, and long-term value.
              </p> */}
            </div>
          </div>

          {/* Bottom note */}
          {/* <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
            <div className="text-sm text-white/75">
              <span className="text-brandGold font-semibold">Board focus:</span>{" "}
              transparency, quality assurance, and sustainable development.
            </div>
            <div className="text-[11px] tracking-[0.22em] text-white/50 uppercase">
              Director Board
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default function About() {
  const heroRef = useReveal(0.12);

  return (
    <div className="font-body text-white overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 w-full"
          style={{
            height: "clamp(520px, 68vh, 620px)",
            backgroundImage: `url(${aboutHero})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/55" />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20 md:py-28">
          <div ref={heroRef} className="reveal max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brandGold/25 bg-black/25 px-4 py-2 text-[11px] tracking-[0.28em] text-brandGold backdrop-blur">
              <Sparkles size={14} className="text-brandGold" />
              NOVANEST PROPERTIES
            </div>

            <h1 className="mt-5 font-luxury text-4xl sm:text-5xl md:text-6xl text-brandGold">
              About Us
            </h1>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href="/inquiries"
                className="w-full sm:w-auto text-center rounded-xl bg-brandGold px-6 py-3 text-sm font-semibold text-[#0b1b3a] hover:opacity-95"
              >
                INQUIRE NOW
              </a>
              <a
                href="/"
                className="w-full sm:w-auto text-center rounded-xl border border-brandGold/50 bg-brandGold/10 px-6 py-3 text-sm font-semibold text-brandGold hover:bg-brandGold/15"
              >
                BACK TO HOME
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="backdrop-blur-[2px]">
        {/* WHY CHOOSE US */}
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:pb-14 pt-10 sm:pt-12">
          <SectionTitle
            title="Why Choose Us"
            subtitle="A refined lifestyle approach built on trust, engineering excellence, and future-ready design."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <WhyCard
              icon={Landmark}
              title="A Legacy of Trust"
              desc="Built on the proven heritage of the Nawaloka Group ensuring long-term reliability, transparency, and confidence in every development."
              delay="reveal-delay-1"
            />
            <WhyCard
              icon={Layers}
              title="Integrated Lifestyle Expertise"
              desc="We go beyond residences integrating healthcare, wellness, sustainability, and modern urban living into holistic lifestyle destinations."
              delay="reveal-delay-2"
            />
            <WhyCard
              icon={Building2}
              title="Engineering Excellence"
              desc="Backed by Nawaloka Construction every project reflects uncompromising quality, precision, and durability."
              delay="reveal-delay-3"
            />
            <WhyCard
              icon={Leaf}
              title="Design Led, Future-Ready"
              desc="Timeless design, intelligent planning, and sustainable practices ensuring relevance, functionality, and value for generations."
              delay="reveal-delay-1"
            />
            <WhyCard
              icon={TrendingUp}
              title="Enduring Value Creation"
              desc="Crafted to appreciate over time offering residents and investors lasting value and peace of mind."
              delay="reveal-delay-2"
            />
            <WhyCard
              icon={Gem}
              title="Discreet Luxury"
              desc="Luxury measured in detail, restraint, and experience every element intentional, refined, and quietly exceptional."
              delay="reveal-delay-3"
            />
          </div>
        </div>

        {/* ABOUT CONTENT */}
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <SectionTitle
            title="NovaNest Properties"
            subtitle="Credibility. Precision. Innovation guided by a legacy of trust and engineered for enduring value."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <GlassCard title="Who We Are">
              <p>
                Novanest Properties is a forward-thinking real estate developer
                redefining contemporary living in Sri Lanka. We create
                thoughtfully curated residential and mixed-use developments that
                reflect a refined balance of design, wellness, sustainability,
                and modern urban living.
              </p>
              <p className="mt-4">
                Rooted in the trusted legacy of the Nawaloka Group and supported
                by the engineering excellence of Nawaloka Construction, Novanest
                Properties brings together credibility, precision, and
                innovation in every project.
              </p>
              <p className="mt-4">
                Our approach is guided by a deep understanding of lifestyle
                evolution where homes are not simply spaces, but environments
                that enhance well-being, longevity, and everyday experience.
              </p>
            </GlassCard>

            <GlassCard title="Our Promise" delay="reveal-delay-2">
              <p>
                Each development is conceived with timeless design principles,
                intelligent planning, and uncompromising quality standards,
                ensuring enduring value for residents, investors, and
                communities alike.
              </p>
              <p className="mt-4">
                Through a commitment to excellence, discretion, and long-term
                vision, Novanest Properties continues to set new benchmarks in
                elevated living.
              </p>

              <div className="mt-6 grid gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-brandGold/70" />
                  <span className="text-sm text-white/85">
                    Timeless, design-led planning
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-brandGold/70" />
                  <span className="text-sm text-white/85">
                    Uncompromising quality standards
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-brandGold/70" />
                  <span className="text-sm text-white/85">
                    Enduring value for communities
                  </span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* VISION / MISSION */}
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:pb-14">
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard title="Vision">
              <p>
                To become a benchmark developer in Sri Lanka, delivering modern,
                sustainable, and high-value real estate solutions that enhance
                lifestyles and communities.
              </p>
            </GlassCard>

            <GlassCard title="Mission" delay="reveal-delay-2">
              <p>
                To create and manage exceptional developments through advanced
                planning, cost optimization, and effective stakeholder
                collaboration, ensuring customer satisfaction and long-term
                value for all parties.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* CHAIRMAN SECTION */}
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:pb-14">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
            {/* Left – Chairman Image */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative w-full max-w-[520px]">
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                  <img
                    src={chairmanImg}
                    alt="Dr. Jayantha Dharmadasa"
                    className="h-[360px] sm:h-[420px] w-full object-cover object-[center_80%]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right – Chairman Message */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            >
              <h2 className="text-3xl sm:text-4xl font-luxury tracking-wide text-brandGold mb-6">
                Chairman’s Message
              </h2>

              <div className="space-y-6 text-white/85 text-justify leading-relaxed text-[15px] sm:text-base break-words">
                <p>
                  At{" "}
                  <span className="font-semibold text-white">
                    NovaNest Properties
                  </span>
                  , we redefine modern living through innovation, purpose, and
                  timely action. We believe meaningful progress comes from
                  taking initiative and delivering excellence without delay.
                </p>

                <p>
                  We uphold the same standards of integrity, reliability, and
                  excellence, rooted in Nawaloka’s trusted legacy built over
                  generations. This foundation of quality and trust continues to
                  guide every project we undertake.
                </p>

                <p>
                  Rainbow Apartments reflects our dedication to innovation,
                  thoughtful design, and exceptional living standards. Our aim
                  is not simply to build apartments, but to create communities
                  that inspire confidence, comfort, and a better future for
                  generations to come.
                </p>
              </div>

              <div className="mt-8 border-l-4 border-brandGold pl-5">
                <h3 className="text-lg font-semibold text-white">
                  Dr. Jayantha Dharmadasa
                </h3>
                <p className="text-sm text-white/60 tracking-wide uppercase">
                  Chairman, Nawaloka Holdings
                </p>
              </div>
            </motion.div>
          </div>

          {/* ✅ NEW: Director Board (after Chairman message) */}
          <div className="mx-auto max-w-6xl mt-10">
            <DirectorBoard />
          </div>
        </div>

        {/* QUICK HIGHLIGHTS STRIP */}
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:pb-14">
          <div className="grid gap-4 md:grid-cols-3">
            <BulletRow
              icon={ShieldCheck}
              title="Quality & Precision"
              desc="Delivery standards driven by engineering strength and uncompromising durability."
              delay="reveal-delay-1"
            />
            <BulletRow
              icon={Target}
              title="Lifestyle-First Planning"
              desc="Spaces designed around wellness, sustainability, and modern urban convenience."
              delay="reveal-delay-2"
            />
            <BulletRow
              icon={Eye}
              title="Quiet Sophistication"
              desc="A discreet luxury approach refined details, elevated experience, timeless appeal."
              delay="reveal-delay-3"
            />
          </div>
        </div>

        {/* FINAL CTA */}
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12 text-center">
            <h4 className="font-luxury text-2xl font-semibold text-brandGold">
              Ready to Explore Elevated Living?
            </h4>

            <p className="mt-3 text-sm text-white/85">
              Contact us today and we’ll guide you through the best available
              opportunities.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <a
                href="/inquiries"
                className="w-full sm:w-auto text-center rounded-xl bg-brandGold px-6 py-3 text-sm font-semibold text-[#0b1b3a] hover:opacity-95"
              >
                SEND INQUIRY
              </a>
              <a
                href="https://wa.me/94714625625"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center rounded-xl border border-brandGold/50 bg-brandGold/10 px-6 py-3 text-sm font-semibold text-brandGold hover:bg-brandGold/15"
              >
                WHATSAPP US
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-to-top */}
      <ScrollToTopButton />

      {/* ✅ Keep reveal css here if you don’t have it globally */}
      <style>{`
        .reveal { opacity: 0; transform: translateY(16px); transition: opacity .7s ease, transform .7s ease; will-change: opacity, transform; }
        .reveal.reveal-show { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: .06s; }
        .reveal-delay-2 { transition-delay: .12s; }
        .reveal-delay-3 { transition-delay: .18s; }
        .reveal-delay-4 { transition-delay: .24s; }
        .shadow-soft { box-shadow: 0 18px 70px rgba(0,0,0,0.20); }
      `}</style>
    </div>
  );
}
