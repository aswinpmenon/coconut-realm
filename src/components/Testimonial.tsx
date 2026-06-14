import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { asset } from "@/lib/utils";

const QUOTE =
  "Coconut Realm rebuilt our core platform with zero downtime and shipped faster than any team we had worked with. Sub-second performance, airtight security, and a system that finally scales with us.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const color = useTransform(progress, range, [
    "hsl(0 0% 35%)",
    "hsl(0 0% 100%)",
  ]);

  return (
    <motion.span style={{ opacity, color }} className="mr-[0.3em]">
      {children}
    </motion.span>
  );
}

export default function Testimonial() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const words = QUOTE.split(" ");

  return (
    <section className="flex min-h-screen items-center px-8 py-24 md:px-28 md:py-32">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-10">
        {/* Eyebrow */}
        <span className="mono mb-2 text-accent" style={{ color: "hsl(var(--accent))" }}>
          Client_Record
        </span>

        {/* Quote symbol */}
        <img
          src={asset("quote-symbol.svg")}
          alt=""
          aria-hidden
          className="h-10 w-14 object-contain"
        />

        {/* Scroll-revealed quote */}
        <h2
          ref={containerRef}
          className="relative flex flex-wrap text-4xl font-medium leading-[1.2] md:text-5xl"
        >
          {words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
          <span className="ml-2 text-muted-foreground">&rdquo;</span>
        </h2>

        {/* Author */}
        <div className="flex items-center gap-4">
          <img
            src={asset("testimonial-avatar.svg")}
            alt="Maya Okonkwo"
            className="h-14 w-14 rounded-full border-[3px] border-foreground object-cover"
          />
          <div className="flex flex-col">
            <span className="text-base font-semibold leading-7 text-foreground">
              Maya Okonkwo
            </span>
            <span className="text-sm font-normal leading-5 text-muted-foreground">
              VP of Engineering, Northwind Systems
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
