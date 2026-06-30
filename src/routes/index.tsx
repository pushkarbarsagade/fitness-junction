import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Dumbbell,
  Flame,
  HeartPulse,
  Activity,
  Zap,
  UserCheck,
  Clock,
  Sparkles,
  ShieldCheck,
  Phone,
  MapPin,
  Mail,
  Instagram,
  Globe,
  ChevronRight,
  Menu,
  X,
  Star,
} from "lucide-react";

const heroImg =
  "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1920&q=80";
const sWeight =
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1024&q=80";
const sCardio =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1024&q=80";
const sFunctional =
  "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=1024&q=80";
const sFatLoss =
  "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1024&q=80";
const g1 =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80";
const g2 =
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80";
const g3 =
  "https://images.unsplash.com/photo-1517637633369-e4cc28755e01?auto=format&fit=crop&w=1200&q=80";
const g4 =
  "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80";
const g5 =
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80";
const g6 =
  "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=80";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fitness Junction | Gym in Chandrapur" },
      {
        name: "description",
        content:
          "Premium gym in Chandrapur — strength training, cardio, functional fitness and personal guidance with modern equipment.",
      },
      { property: "og:title", content: "Fitness Junction | Gym in Chandrapur" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

/* ---------- helpers ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("animate-fade-up");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => {
      el.style.opacity = "0";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1600;
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            setN(Math.floor(p * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#membership", label: "Membership" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

/* ---------- page ---------- */

function Home() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="brushed min-h-screen overflow-x-hidden text-foreground">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-background/70 border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-5">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md border border-silver/30 bg-gradient-to-br from-chrome to-steel font-display text-xl text-background shadow-[0_0_24px_rgba(255,255,255,0.12)]">
              FJ
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl tracking-[0.15em] text-metal">FITNESS</div>
              <div className="font-display text-xs tracking-[0.3em] text-muted-foreground -mt-1">JUNCTION</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-silver after:transition-all hover:after:w-full"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a href="#membership" className="btn-metal hidden md:inline-flex !py-2 !px-5 !text-xs">
            Join Today
          </a>
          <button
            className="lg:hidden text-foreground"
            onClick={() => setMenu((m) => !m)}
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>

        {menu && (
          <div className="lg:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl">
            <div className="flex flex-col px-5 py-4 gap-3">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenu(false)}
                  className="text-sm uppercase tracking-wider text-muted-foreground"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Dark gym interior with dumbbells"
            width={1920}
            height={1280}
            className="h-full w-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>

        {/* particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="absolute block rounded-full bg-silver/40"
              style={{
                width: `${2 + (i % 4)}px`,
                height: `${2 + (i % 4)}px`,
                left: `${(i * 53) % 100}%`,
                top: `${(i * 37) % 100}%`,
                animation: `float-particle ${6 + (i % 6)}s ease-in-out ${i * 0.4}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-5 sm:pb-24 sm:pt-32">
          <div className="max-w-3xl" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-silver/30 bg-white/5 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-silver animate-pulse" />
              Admission Open · Chandrapur
            </div>
            <h1 className="font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
              <span className="text-metal">BUILD STRENGTH.</span>
              <br />
              <span className="text-foreground">BUILD CONFIDENCE.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground">
              Premium Fitness Training · Modern Equipment · Results That Matter.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a href="#membership" className="btn-metal w-full sm:w-auto">
                Join Today <ChevronRight className="h-4 w-4" />
              </a>
              <a href="tel:+919158832103" className="btn-ghost-metal w-full sm:w-auto">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href="#membership" className="btn-ghost-metal w-full sm:w-auto">View Membership</a>
            </div>

            {/* stats */}
            <div className="mt-14 grid grid-cols-1 gap-4 max-w-2xl sm:mt-16 sm:grid-cols-3 sm:gap-6">
              {[
                { n: 16, suf: "+", l: "Hours Daily" },
                { n: 9, suf: "+", l: "Service Areas" },
                { n: 100, suf: "%", l: "Member Focus" },
              ].map((s) => (
                <div key={s.l} className="border-l border-silver/30 pl-4">
                  <div className="font-display text-4xl sm:text-5xl text-metal">
                    <Counter to={s.n} suffix={s.suf} />
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground text-xs uppercase tracking-[0.3em] animate-pulse">
          Scroll
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-pad relative">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10 items-center sm:px-5 lg:gap-16">
          <div data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver mb-4">About Us</div>
            <h2 className="font-display text-4xl sm:text-6xl leading-tight">
              <span className="text-metal">FORGED</span> FOR THOSE WHO <br />
              REFUSE TO QUIT.
            </h2>
            <p className="mt-6 text-muted-foreground text-base leading-relaxed">
              Fitness Junction is dedicated to helping individuals achieve their health and
              fitness goals through quality training, a motivating atmosphere, and modern
              workout equipment. Whether you're just beginning your fitness journey or
              working toward advanced goals, we provide a supportive environment for every
              member.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { l: "Certified Trainers", v: "Personal guidance" },
                { l: "Open 6 days", v: "Mon – Sat" },
                { l: "Unisex Gym", v: "All welcome" },
                { l: "Hygienic Facility", v: "Clean & maintained" },
              ].map((i) => (
                <div key={i.l} className="glass-card metal-border rounded-md p-4">
                  <div className="text-sm font-semibold">{i.l}</div>
                  <div className="text-xs text-muted-foreground mt-1">{i.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative" data-reveal>
            <div className="glass-card metal-border rounded-lg p-2 overflow-hidden">
              <img
                src={g1}
                alt="Fitness Junction gym floor"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full h-[320px] rounded-md object-cover sm:h-[520px]"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass-card metal-border rounded-md p-5 backdrop-blur-xl hidden sm:block">
              <div className="font-display text-4xl text-metal">
                <Counter to={2} />+
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Certified Trainers
              </div>
            </div>
          </div>
        </div>

        {/* trainers */}
        <div className="mx-auto max-w-7xl px-4 mt-24 sm:px-5">
          <div className="text-center mb-10" data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">Meet The Team</div>
            <h3 className="font-display text-2xl sm:text-5xl mt-2">CERTIFIED PERSONAL TRAINERS</h3>
          </div>
          <div className="grid gap-6 max-w-4xl mx-auto sm:grid-cols-2">
            {[
              { name: "Abhinav Raut", phone: "+91 83788 08316" },
              { name: "Shubham Deharkar", phone: "+91 91588 32103" },
            ].map((t) => (
              <div key={t.name} className="glass-card glass-card-hover metal-border rounded-md p-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:p-6 sm:gap-5" data-reveal>
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-chrome to-steel flex items-center justify-center font-display text-2xl text-background shrink-0">
                  {t.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <div className="text-left">
                  <div className="font-display text-lg tracking-wide sm:text-xl">{t.name}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                    Certified Personal Trainer & Nutritionist
                  </div>
                  <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="text-sm text-silver mt-2 inline-flex items-center gap-2 hover:text-foreground transition">
                    <Phone className="h-3.5 w-3.5" /> {t.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad relative bg-surface/40">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-14" data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">Why Choose Us</div>
            <h2 className="font-display text-4xl sm:text-6xl mt-3">
              <span className="text-metal">EVERY DETAIL,</span> DIALED IN.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { i: Dumbbell, t: "Modern Gym Equipment", d: "Quality machines and free weights for every workout." },
              { i: UserCheck, t: "Personal Guidance", d: "Trainers ready to coach you through every rep." },
              { i: HeartPulse, t: "Friendly Environment", d: "Welcoming space where everyone can train comfortably." },
              { i: Flame, t: "Weight Loss Programs", d: "Structured plans to support healthy fat loss." },
              { i: Zap, t: "Muscle Building", d: "Progressive strength training that delivers results." },
              { i: Activity, t: "Strength Training", d: "Build raw power with classic compound lifts." },
              { i: HeartPulse, t: "Cardio Zone", d: "Treadmills, cycles and routines for conditioning." },
              { i: Sparkles, t: "Hygienic Facility", d: "Clean, maintained and member-friendly daily." },
              { i: Clock, t: "Flexible Timings", d: "Train on your schedule, 6:00 AM to 10:00 PM." },
            ].map(({ i: Icon, t, d }) => (
              <div
                key={t}
                data-reveal
                className="glass-card glass-card-hover metal-border rounded-lg p-6 group"
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-md bg-gradient-to-br from-chrome to-steel flex items-center justify-center text-background shrink-0 transition-transform group-hover:rotate-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl tracking-wide">{t}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between mb-12 gap-6" data-reveal>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-silver">Our Services</div>
              <h2 className="font-display text-4xl sm:text-6xl mt-3">
                TRAINING <span className="text-metal">PROGRAMS</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm">
              From your first session to your strongest lift — programs built around
              progress, form and consistency.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { img: sWeight, t: "Weight Training", d: "Develop strength and muscle with free weights and resistance machines." },
              { img: sFatLoss, t: "Fat Loss", d: "Structured workouts designed to support calorie burning and overall fitness." },
              { img: sWeight, t: "Muscle Gain", d: "Programs focused on progressive overload and consistent muscle development." },
              { img: sCardio, t: "Cardio Fitness", d: "Improve endurance with treadmills, cycles and cardio-based routines." },
              { img: sFunctional, t: "Functional Training", d: "Mobility, balance, coordination and athletic performance work." },
              { img: sFatLoss, t: "Personal Training", d: "Customised guidance tailored to individual goals (on request)." },
            ].map((s, idx) => (
              <article
                key={idx}
                data-reveal
                className="glass-card glass-card-hover metal-border rounded-lg overflow-hidden group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.t}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute top-4 left-4 text-xs font-display tracking-[0.25em] text-silver">
                    0{idx + 1}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl tracking-wide">{s.t}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.d}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-silver group-hover:text-foreground transition">
                    Learn more <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="section-pad bg-surface/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-silver/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-chrome/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="text-center mb-14" data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">Membership Plans</div>
            <h2 className="font-display text-4xl sm:text-6xl mt-3">
              CHOOSE YOUR <span className="text-metal">JOURNEY</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm">
              Flexible plans for every commitment level. Contact us for current pricing and ongoing offers.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Monthly", tag: "Start strong" },
              { name: "Quarterly", tag: "Build the habit", featured: true },
              { name: "Half-Year", tag: "Real change" },
              { name: "Annual", tag: "Best value" },
            ].map((p) => (
              <div
                key={p.name}
                data-reveal
                className={`glass-card glass-card-hover metal-border relative rounded-lg p-6 sm:p-7 ${
                  p.featured ? "ring-1 ring-silver/40 scale-[1.02]" : ""
                }`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-chrome to-steel text-background text-[10px] uppercase tracking-widest font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{p.tag}</div>
                <h3 className="font-display text-3xl mt-2">{p.name}</h3>
                <div className="mt-4 text-metal font-display text-2xl">Contact for Pricing</div>
                <ul className="mt-6 space-y-3 text-sm">
                  {["Unlimited Gym Access", "Professional Guidance", "Flexible Timings"].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-silver" /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn-ghost-metal w-full mt-7 !text-xs">
                  Contact for Pricing
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section-pad">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between mb-12 gap-6" data-reveal>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-silver">Gallery</div>
              <h2 className="font-display text-4xl sm:text-6xl mt-3">
                INSIDE THE <span className="text-metal">JUNCTION</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-md">
              A look at our floor, equipment and training environment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {[
              { src: g1, label: "Strength Zone", span: "h-80 sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:h-[640px]" },
              { src: g2, label: "Gym Equipment", span: "h-64 sm:h-72 lg:h-[312px]" },
              { src: g3, label: "Bench Press", span: "h-64 sm:h-72 lg:h-[312px]" },
              { src: g4, label: "Weight Plates", span: "h-64 sm:h-72 lg:h-[312px]" },
              { src: g5, label: "Cardio Area", span: "h-64 sm:h-72 lg:h-[312px]" },
              { src: g6, label: "Workout Sessions", span: "h-64 sm:h-72 lg:col-span-1 lg:h-[312px]" },
            ].map((it, i) => (
              <div
                key={i}
                data-reveal
                className={`relative overflow-hidden rounded-md metal-border group ${it.span}`}
              >
                <img
                  src={it.src}
                  alt={it.label}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-silver">0{i + 1}</div>
                  <div className="font-display text-xl tracking-wide">{it.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="section-pad bg-surface/40">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-12" data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">Member Voices</div>
            <h2 className="font-display text-4xl sm:text-6xl mt-3">
              WHAT MEMBERS <span className="text-metal">SAY</span>
            </h2>
            <p className="text-muted-foreground mt-3 text-sm max-w-lg mx-auto">
              Live Google Reviews can be embedded here once verified. Below is a placeholder layout.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "Member Review", t: "A motivating environment with helpful trainers. The equipment is well maintained." },
              { n: "Member Review", t: "Friendly staff and clean facility. Flexible hours make it easy to fit workouts in." },
              { n: "Member Review", t: "Good place to start your fitness journey — the trainers actually guide you through form." },
            ].map((r, i) => (
              <div key={i} data-reveal className="glass-card glass-card-hover metal-border rounded-lg p-6">
                <div className="flex gap-0.5 text-silver mb-3">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{r.t}"</p>
                <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-chrome to-steel" />
                  <div>
                    <div className="text-sm font-medium">{r.n}</div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Google Review · Placeholder</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-5">
          <div className="text-center mb-12" data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">FAQ</div>
            <h2 className="font-display text-4xl sm:text-6xl mt-3">
              <span className="text-metal">QUESTIONS,</span> ANSWERED.
            </h2>
          </div>
          <div className="space-y-3">
            {[
              { q: "What are the gym timings?", a: "Monday to Saturday, 6:00 AM – 10:00 PM." },
              { q: "Where is Fitness Junction located?", a: "1st Floor, Nagari Sahkari Patsanstha, Azad Chowk, Tukum, Chandrapur, Maharashtra 442401." },
              { q: "Do you offer beginner-friendly workouts?", a: "Yes — beginners can start with guidance suited to their fitness level." },
              { q: "How can I contact the gym?", a: "Call +91 91588 32103 or visit during business hours." },
            ].map((f, i) => (
              <details
                key={i}
                data-reveal
                className="glass-card metal-border rounded-md group p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-lg tracking-wide">{f.q}</span>
                  <span className="text-silver group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-2 lg:gap-12 sm:px-5">
          <div data-reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-silver">Contact</div>
            <h2 className="font-display text-4xl sm:text-6xl mt-3">
              VISIT THE <span className="text-metal">JUNCTION</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-md text-sm">
              Drop in for a tour or call us to learn more about membership.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  i: MapPin,
                  l: "Address",
                  v: "1st Floor, Nagari Sahkari Patsanstha, Azad Chowk, Tukum, Chandrapur, Maharashtra 442401",
                },
                { i: Phone, l: "Phone", v: "+91 91588 32103", href: "tel:+919158832103" },
                { i: Clock, l: "Hours", v: "Monday – Saturday · 6:00 AM – 10:00 PM" },
                { i: Globe, l: "Website", v: "fitjunction.in", href: "http://fitjunction.in" },
                { i: Instagram, l: "Instagram", v: "@fitness_junction1996", href: "https://instagram.com/fitness_junction1996" },
              ].map((c) => (
                <div key={c.l} className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-md bg-gradient-to-br from-chrome to-steel text-background flex items-center justify-center shrink-0">
                    <c.i className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{c.l}</div>
                    {c.href ? (
                      <a href={c.href} className="text-base text-foreground hover:text-silver transition">{c.v}</a>
                    ) : (
                      <div className="text-base text-foreground">{c.v}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+919158832103" className="btn-metal">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href="https://maps.google.com/?q=Azad+Chowk+Tukum+Chandrapur"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-metal"
              >
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </div>

          <div data-reveal className="glass-card metal-border min-h-[320px] overflow-hidden rounded-lg h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[500px]">
            <iframe
              title="Fitness Junction Location"
              src="https://www.google.com/maps?q=Azad+Chowk+Tukum+Chandrapur+Maharashtra+442401&output=embed"
              className="h-full w-full"
              style={{ border: 0, filter: "grayscale(0.8) invert(0.92) contrast(0.9)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-3 sm:px-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-silver/30 bg-gradient-to-br from-chrome to-steel font-display text-xl text-background shadow-[0_0_24px_rgba(255,255,255,0.12)]">
                FJ
              </div>
              <div className="leading-tight">
                <div className="font-display text-2xl tracking-[0.15em] text-metal">FITNESS</div>
                <div className="font-display text-xs tracking-[0.3em] text-muted-foreground">JUNCTION</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-5">
              Build Strength · Stay Healthy · Stay Consistent
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-silver mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm">
              {NAV.filter((n) => ["Home", "About", "Membership", "Gallery", "Contact"].includes(n.label)).map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="text-muted-foreground hover:text-foreground transition">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-silver mb-4">Reach Us</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Azad Chowk, Tukum, Chandrapur 442401</li>
              <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0" /> +91 91588 32103</li>
              <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0" /> fitjunction.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-5">
            <div>© {new Date().getFullYear()} Fitness Junction. All rights reserved.</div>
            <div className="uppercase tracking-[0.3em]">Chandrapur · Maharashtra</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
