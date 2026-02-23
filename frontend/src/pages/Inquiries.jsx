// src/pages/Inquiries.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  Building2,
  Loader2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

/* ================= Theme ================= */
const GOLD = "#C9A227";
const NAVY = "#06122E";
const WHITE = "#EAF0FF";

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

/* ================= Helpers ================= */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(email || "").trim());
}

// ✅ Allow only digits plus + and -
// ✅ Max 15 digits (not counting + or -)
function sanitizePhone(raw) {
  let s = String(raw || "");
  s = s.replace(/[^\d+\-]/g, "");

  const firstSign = s.match(/^[+\-]/)?.[0] || "";
  s = firstSign + s.replace(/[+\-]/g, "").replace(/\D/g, "");

  const digits = s.replace(/[+\-]/g, "");
  const limited = digits.slice(0, 15);

  return firstSign + limited;
}

function isValidPhone(phone) {
  return /^[+\-]?\d{7,15}$/.test(String(phone || ""));
}

function onlyDigits(v) {
  return String(v || "").replace(/\D+/g, "");
}

/* ================= Inputs (Glassy) ================= */
const Field = ({ label, error, ...props }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between gap-3">
      <label className="text-sm font-medium text-white/80">{label}</label>
      {error ? (
        <span className="text-[11px] text-rose-200/90">{error}</span>
      ) : null}
    </div>
    <input
      {...props}
      className={[
        "w-full rounded-xl px-4 py-3 text-sm outline-none transition",
        "bg-white/5 border border-white/12 backdrop-blur-md",
        "text-white placeholder:text-white/40",
        "focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/30",
        error
          ? "border-rose-400/35 focus:border-rose-400/45 focus:ring-rose-400/20"
          : "",
      ].join(" ")}
    />
  </div>
);

const TextArea = ({ label, error, ...props }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between gap-3">
      <label className="text-sm font-medium text-white/80">{label}</label>
      {error ? (
        <span className="text-[11px] text-rose-200/90">{error}</span>
      ) : null}
    </div>
    <textarea
      {...props}
      className={[
        "w-full rounded-xl px-4 py-3 text-sm outline-none transition resize-none",
        "bg-white/5 border border-white/12 backdrop-blur-md",
        "text-white placeholder:text-white/40",
        "focus:border-[#C9A227]/60 focus:ring-2 focus:ring-[#C9A227]/30",
        error
          ? "border-rose-400/35 focus:border-rose-400/45 focus:ring-rose-400/20"
          : "",
      ].join(" ")}
    />
  </div>
);

/* ================= Contact Card ================= */
function ContactCard({ icon: Icon, title, subtitle, href }) {
  const r = useReveal(0.18);
  const external = href?.startsWith("http");

  return (
    <a
      ref={r}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={[
        "reveal group block rounded-2xl p-4",
        "border border-white/10 bg-white/5 backdrop-blur-xl",
        "shadow-[0_18px_55px_rgba(0,0,0,0.45)]",
        "transition duration-700 ease-out will-change-transform will-change-opacity",
        "hover:-translate-y-1 hover:shadow-[0_26px_80px_rgba(0,0,0,0.55)] hover:border-white/15",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]/40",
      ].join(" ")}
    >
      <div className="flex items-center gap-4">
        <div
          className="grid h-11 w-11 place-items-center rounded-full border"
          style={{
            borderColor: "rgba(201,162,39,.35)",
            background: "rgba(201,162,39,.10)",
          }}
        >
          <Icon size={18} style={{ color: GOLD }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold" style={{ color: GOLD }}>
            {title}
          </div>
          <div className="mt-1 text-xs truncate text-white/70" title={subtitle}>
            {subtitle}
          </div>
        </div>

        <div className="text-lg text-white/40 transition">
          <span className="group-hover:text-white/80">›</span>
        </div>
      </div>
    </a>
  );
}

export default function Inquiries() {
  const heroRef = useReveal(0.16);
  const formRef = useReveal(0.16);
  const mapRef = useReveal(0.16);

  // ✅ backend endpoint
  const API_URL =
    "https://lite-abc-alloy-barbie.trycloudflare.com/api/mail/send";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    robot: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    ok: null,
    text: "",
  });

  // ✅ simple "I'm not a robot" checkbox
  const [notRobot, setNotRobot] = useState(false);

  const validate = (nextForm = form, robotChecked = notRobot) => {
    const e = { name: "", email: "", phone: "", message: "", robot: "" };

    if (!nextForm.name.trim()) e.name = "Name required";

    if (!nextForm.email.trim()) e.email = "Email required";
    else if (!isValidEmail(nextForm.email))
      e.email = "Invalid email (example: name@gmail.com)";

    if (!nextForm.phone.trim()) e.phone = "Phone required";
    else if (!isValidPhone(nextForm.phone))
      e.phone = "Only digits, + or - (7–15 digits)";

    if (!nextForm.message.trim()) e.message = "Message required";

    if (!robotChecked) e.robot = "Please confirm you're not a robot";

    setErrors(e);
    return !Object.values(e).some(Boolean);
  };

  const onChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const cleaned = sanitizePhone(value);
      setForm((p) => ({ ...p, phone: cleaned }));
      return;
    }

    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: null, text: "" });

    const ok = validate(form, notRobot);
    if (!ok) {
      setStatus({
        loading: false,
        ok: false,
        text: "Please fix the highlighted fields.",
      });
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.message || "Failed to send inquiry");
      }

      setStatus({
        loading: false,
        ok: true,
        text: "✅ Inquiry sent successfully! We will contact you soon.",
      });

      setForm({ name: "", email: "", phone: "", message: "" });
      setNotRobot(false);
      setErrors({ name: "", email: "", phone: "", message: "", robot: "" });
    } catch (err) {
      setStatus({
        loading: false,
        ok: false,
        text:
          err?.message ||
          "Something went wrong. Please check backend and try again.",
      });
    }
  };

  const WHATSAPP_PHONE = "+94714625625";
  const CALL_PHONE = "0117526555";
  const EMAIL = "info@nnpsl.com";
  const ADDRESS = "129 Angulana Station Rd, Moratuwa 10400";

  const MAP_EMBED =
    "https://www.google.com/maps?q=Colombo%20Sri%20Lanka&output=embed";
  const MAP_LINK = useMemo(
    () => MAP_EMBED.replace("&output=embed", ""),
    [MAP_EMBED]
  );

  const canSend =
    !status.loading &&
    notRobot &&
    form.name.trim().length > 0 &&
    isValidEmail(form.email) &&
    isValidPhone(form.phone) &&
    form.message.trim().length > 0;

  return (
    <div className="font-body min-h-screen">
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 -top-28 h-56 bg-gradient-to-b from-[#C9A227]/12 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-24 h-72 bg-gradient-to-b from-[#06122E]/30 to-transparent blur-3xl" />

        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div ref={heroRef} className="reveal page-intro">
            <h1
              className="font-luxury text-4xl font-semibold md:text-6xl"
              style={{ color: GOLD }}
            >
              Inquiries
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 md:text-base">
              Get in touch to find your perfect luxury home. Our team will reply
              as soon as possible.
            </p>

            <div
              className="mt-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs"
              style={{
                borderColor: "rgba(255,255,255,.12)",
                color: WHITE,
                background: "rgba(255,255,255,.04)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              <Building2 size={16} style={{ color: GOLD, opacity: 0.95 }} />
              Rainbow Apartments • Luxury Living
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {/* Form */}
            <div
              ref={formRef}
              className={[
                "reveal lg:col-span-2 rounded-2xl p-5 md:p-7",
                "border border-white/10 bg-white/5 backdrop-blur-xl",
                "shadow-[0_20px_70px_rgba(0,0,0,0.45)]",
              ].join(" ")}
            >
              <div className="flex items-end justify-between gap-4">
                <h2
                  className="font-luxury text-2xl md:text-3xl"
                  style={{ color: GOLD }}
                >
                  Send Inquiry
                </h2>
              </div>

              {status.ok !== null && (
                <div
                  className={[
                    "mt-5 rounded-xl border px-4 py-3 text-sm flex items-start gap-3",
                    status.ok
                      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-100"
                      : "border-rose-400/25 bg-rose-400/10 text-rose-100",
                  ].join(" ")}
                >
                  {status.ok ? (
                    <CheckCircle2 className="mt-0.5" size={18} />
                  ) : (
                    <AlertTriangle className="mt-0.5" size={18} />
                  )}
                  <div className="leading-6">{status.text}</div>
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  required
                  disabled={status.loading}
                  error={errors.name}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="name@gmail.com"
                    type="email"
                    required
                    disabled={status.loading}
                    error={errors.email}
                    pattern="^[^\\s@]+@[^\\s@]+\\.[A-Za-z]{2,}$"
                    title="Please enter a valid email like name@gmail.com"
                  />

                  <Field
                    label="Phone"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="Phone Number"
                    required
                    disabled={status.loading}
                    error={errors.phone}
                    inputMode="tel"
                    autoComplete="tel"
                    onKeyDown={(e) => {
                      const allowed = [
                        "Backspace",
                        "Delete",
                        "ArrowLeft",
                        "ArrowRight",
                        "Tab",
                        "Home",
                        "End",
                      ];
                      if (allowed.includes(e.key)) return;

                      if (/^\d$/.test(e.key)) return;

                      if (
                        (e.key === "+" || e.key === "-") &&
                        e.target.selectionStart === 0
                      ) {
                        const hasSign = /^[+\-]/.test(e.currentTarget.value);
                        if (!hasSign) return;
                      }

                      e.preventDefault();
                    }}
                  />
                </div>

                <TextArea
                  label="Message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={5}
                  placeholder="Tell us what you are looking for..."
                  required
                  disabled={status.loading}
                  error={errors.message}
                />

                {/* ✅ Simple I'm not a robot */}
                <div
                  className={[
                    "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4",
                    "shadow-[0_12px_40px_rgba(0,0,0,0.35)]",
                  ].join(" ")}
                >
                  <label className="flex items-start gap-3 select-none">
                    <input
                      type="checkbox"
                      checked={notRobot}
                      disabled={status.loading}
                      onChange={(e) => {
                        const v = e.target.checked;
                        setNotRobot(v);
                        if (errors.robot) {
                          setErrors((p) => ({ ...p, robot: "" }));
                        }
                      }}
                      className="mt-1 h-4 w-4 accent-[#C9A227]"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white/85">
                        I’m not a robot
                      </div>

                      {errors.robot ? (
                        <div className="mt-2 text-[11px] text-rose-200/90">
                          {errors.robot}
                        </div>
                      ) : (
                        <div className="mt-1 text-xs text-white/60">
                          Please confirm before sending.
                        </div>
                      )}
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!canSend}
                  className={[
                    "mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3",
                    "text-sm font-semibold transition",
                    "shadow-[0_18px_40px_rgba(201,162,39,0.25)]",
                    "hover:translate-y-[-1px] active:translate-y-0",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]/40",
                    canSend ? "opacity-100" : "opacity-60 cursor-not-allowed",
                  ].join(" ")}
                  style={{ background: GOLD, color: NAVY }}
                  onClick={() => {
                    if (!canSend) validate(form, notRobot);
                  }}
                >
                  {status.loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      SENDING...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      SEND INQUIRY
                    </>
                  )}
                </button>

                <div className="md:hidden text-center text-xs text-white/60">
                  We usually reply within 24 hours
                </div>
              </form>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <ContactCard
                icon={MessageCircle}
                title="WHATSAPP US"
                subtitle="Fast response on WhatsApp"
                href={`https://wa.me/${onlyDigits(WHATSAPP_PHONE)}`}
              />
              <ContactCard
                icon={Phone}
                title="CALL US"
                subtitle="0117 526 555"
                href={`tel:${CALL_PHONE}`}
              />
              <ContactCard
                icon={Mail}
                title="EMAIL"
                subtitle={EMAIL}
                href={`mailto:${EMAIL}`}
              />
              <ContactCard
                icon={MapPin}
                title="LOCATION"
                subtitle={ADDRESS}
                href={MAP_LINK}
              />

              <div
                ref={mapRef}
                className={[
                  "reveal overflow-hidden rounded-2xl",
                  "border border-white/10 bg-white/5 backdrop-blur-xl",
                  "shadow-[0_18px_60px_rgba(0,0,0,0.40)]",
                ].join(" ")}
              />
            </div>
          </div>

          <div className="mt-14 text-center text-xs text-white/50">
            © {new Date().getFullYear()} Rainbow Apartments. All Rights Reserved.
          </div>
        </div>
      </section>

      <style>{`
        .page-intro { animation: pageIn .75s cubic-bezier(.22,1,.36,1) both; }
        @keyframes pageIn {
          from { transform: translateY(14px); opacity: 0; filter: blur(4px); }
          to   { transform: translateY(0); opacity: 1; filter: blur(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(18px) scale(.985);
          filter: blur(4px);
          transition: opacity .75s ease, transform .75s cubic-bezier(.22,1,.36,1), filter .75s ease;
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