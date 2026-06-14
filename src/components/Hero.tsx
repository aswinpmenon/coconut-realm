import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/utils";

// Swap this for your own background video. Falls back to the dark gradient
// poster below if the URL is unreachable.
const VIDEO_URL =
  "https://cdn.coverr.co/videos/coverr-typing-on-a-keyboard-1572/1080p.mp4";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Capabilities", href: "#", icon: true },
  { label: "Process", href: "#" },
  { label: "Showcase", href: "#" },
  { label: "Contact", href: "#" },
];

const TRUST_LABELS = [
  "High-Performance Stack",
  "Zero-Downtime Pipeline",
  "Enterprise Hardening",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Hero text group: drift up and fade over the first half of the scroll.
  const textY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Showcase image: slower parallax drift.
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, -250]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* Navbar */}
      <nav className="relative z-40 flex items-center justify-between px-8 py-4 md:px-28">
        <div className="flex items-center gap-12 md:gap-20">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src={asset("logo.svg")}
              alt="Coconut Realm logo"
              className="h-8 w-8"
            />
            <span className="text-xl font-bold tracking-tight">
              Coconut Realm
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
                {link.icon && <ChevronDown className="h-4 w-4" />}
              </a>
            ))}
          </div>
        </div>

        <Button className="rounded-lg text-sm font-semibold">
          Let's Build
        </Button>
      </nav>

      {/* Hero content */}
      <div className="relative z-30 mt-16 flex flex-col items-center px-4 text-center md:mt-20">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="flex flex-col items-center"
        >
          {/* Tag pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="liquid-glass mb-6 flex items-center gap-2 rounded-lg px-3 py-2"
          >
            <span className="rounded-md bg-foreground px-2 py-0.5 text-sm font-medium text-background">
              NEW
            </span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Now onboarding select partners
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-3 text-5xl font-medium leading-tight tracking-[-2px] md:text-7xl md:leading-[1.15]"
          >
            Digital Ecosystems.
            <br />
            Engineered to{" "}
            <span className="font-serif font-normal italic">Scale.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "hsl(var(--hero-subtitle))" }}
            className="mb-8 text-lg font-normal leading-6 opacity-90"
          >
            We engineer high-performance digital systems for teams that demand
            <br />
            precision, security, and real scale.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="pill" className="font-medium">
                Initialize Project
              </Button>
            </motion.div>

            {/* Trust strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-muted-foreground">
              {TRUST_LABELS.map((label, i) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="mono">{label}</span>
                  {i < TRUST_LABELS.length - 1 && (
                    <span aria-hidden className="text-muted-foreground/60">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Showcase + Video area */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative mt-16 w-screen"
        style={{
          marginLeft: "calc(-50vw + 50%)",
          aspectRatio: "16 / 9",
        }}
      >
        {/* Always-present gradient backdrop. Stays visible as a graceful
            fallback when the external video can't load, and gives the
            luminosity-blended mockup some color to render against. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 65% at 50% 42%, hsl(233 90% 48% / 0.55) 0%, hsl(233 85% 38% / 0.28) 38%, transparent 72%), radial-gradient(90% 80% at 50% 110%, hsl(233 80% 28% / 0.45) 0%, transparent 60%), linear-gradient(180deg, hsl(0 0% 7%) 0%, hsl(0 0% 2%) 100%)",
          }}
        />

        {/* Background video (layers over the gradient once it loads) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>

        {/* Subtle dark overlay so the video stays on-brand */}
        <div className="absolute inset-0 bg-background/20" />

        {/* Foreground showcase mockup with parallax.
            Centering is done by this flex wrapper — NOT Tailwind translate
            utilities — because Framer Motion writes an inline `transform` for
            the parallax `y`, which would otherwise clobber a translate class.
            NOTE: A normal blend keeps the mockup sharp over the gradient (and
            looks good with or without the background video). If you supply a
            bright, moving background video, add `mixBlendMode: "luminosity"`
            for the ghosted-into-the-footage look. */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.img
            src={asset("showcase.svg")}
            alt="System architecture mockup"
            style={{ y: showcaseY }}
            className="w-[90%] max-w-5xl rounded-2xl border border-border/60 shadow-[0_30px_120px_-20px_hsl(233_90%_55%/0.45)] ring-1 ring-white/5"
          />
        </div>

        {/* Bottom gradient fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-40 w-full bg-gradient-to-t from-background to-transparent" />
      </motion.div>
    </section>
  );
}
