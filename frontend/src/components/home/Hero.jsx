import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import coverImg from "../../assets/cover.jpg";
import { C, reveal, staggerWrap, titleRotate } from "./styles";
import { GoldButton, GhostButton } from "./shared/HomeUI";

function usePrefersReducedMotion() {
  const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  return mq ? mq.matches : false;
}

export default function Hero({ onViewApartments }) {
  const heroRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "18%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], reduced ? [0.9, 0.9] : [0.95, 0.65]);

  return (
    <section ref={heroRef} className="relative min-h-[90vh] overflow-hidden" style={{ color: C.textGold }}>
      <motion.div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${coverImg})`, y: bgY }} />

      <motion.div
        className="absolute inset-0"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(900px 520px at 30% 35%, rgba(201,162,39,.20), rgba(5,10,31,.55) 55%, rgba(5,10,31,.92) 100%)",
        }}
      />
      <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 140px rgba(0,0,0,.60)" }} />

      {!reduced ? (
        <div className="pointer-events-none absolute inset-0 opacity-70">
          {[...Array(14)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute block rounded-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: [0, 0.9, 0.2], y: [-20, -140], x: [0, (i % 2 === 0 ? 1 : -1) * (18 + i * 2)] }}
              transition={{ duration: 6 + i * 0.2, repeat: Infinity, delay: i * 0.25, ease: "easeOut" }}
              style={{
                width: 3 + (i % 3),
                height: 3 + (i % 3),
                left: `${6 + i * 6}%`,
                top: `${55 + (i % 4) * 10}%`,
                background: "rgba(241,213,138,.75)",
              }}
            />
          ))}
        </div>
      ) : null}

      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <motion.div variants={staggerWrap} initial="hidden" animate="show" className="max-w-3xl">
          <motion.h1
            variants={titleRotate}
            className="text-4xl md:text-6xl font-semibold tracking-wide font-luxury"
            style={{ color: C.textGold, textShadow: "0 10px 35px rgba(0,0,0,.35)" }}
          >
            A New Standard of Luxury Living
          </motion.h1>

          <motion.p variants={reveal} className="mt-4 max-w-xl text-sm md:text-base font-body" style={{ color: C.textGoldSoft }}>
            Elegant residences designed for comfort, privacy, and long-term value.
          </motion.p>

          <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-3">
            <GoldButton onClick={onViewApartments}>VIEW APARTMENTS</GoldButton>
            <GhostButton href="https://wa.me/94771234567">WHATSAPP US</GhostButton>
          </motion.div>

          <motion.div variants={staggerWrap} className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              { k: "20+", v: "Luxury Units" },
              { k: "24/7", v: "Security" },
              { k: "Top", v: "City Locations" },
            ].map((x) => (
              <motion.div
                key={x.k}
                variants={reveal}
                whileHover={{ y: -6 }}
                className="rounded-2xl p-4"
                style={{
                  border: `1px solid ${C.borderGold}`,
                  background: "rgba(11,21,56,.35)",
                  backdropFilter: C.glass,
                  WebkitBackdropFilter: C.glass,
                  boxShadow: "0 18px 60px rgba(0,0,0,.28)",
                }}
              >
                <div className="text-2xl font-semibold font-luxury" style={{ color: C.textGold }}>
                  {x.k}
                </div>
                <div className="text-xs tracking-wide font-body" style={{ color: C.textGoldSoft }}>
                  {x.v}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
