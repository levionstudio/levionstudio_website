import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { approach } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/** One principle row. Reports itself as active while it crosses the middle of the viewport. */
const Row = ({
  a,
  index,
  active,
  onActive,
}: {
  a: (typeof approach)[number];
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  const inMiddle = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inMiddle) onActive(index);
  }, [inMiddle, index, onActive]);

  return (
    <li
      ref={ref}
      className={cn(
        "grid grid-cols-[4.5rem_1fr] items-center gap-4 border-t border-background/15 py-6 transition-opacity duration-500 last:border-b md:grid-cols-[6.5rem_1fr] md:py-8",
        active ? "opacity-100" : "opacity-35",
      )}
    >
      <motion.span
        aria-hidden
        animate={{ scale: active ? 1 : 0.85 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={cn(
          "origin-left font-display text-6xl font-extrabold leading-none transition-colors duration-500 md:text-8xl",
          active ? "text-primary" : "text-background",
        )}
      >
        {a.letter}
      </motion.span>
      <div>
        <h3 className="font-display text-xl font-bold md:text-2xl">{a.title}</h3>
        <p className="mt-1 text-background/65">{a.text}</p>
      </div>
    </li>
  );
};

/**
 * The studio's working principles spell L-E-V-I-O-N. As you scroll, the row crossing the middle of the
 * screen lights up, and its letter lights up in the pinned word on the left.
 */
const Approach = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="approach" className="relative scroll-mt-20 bg-foreground text-background">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />

      <Container className="relative py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow className="text-background/50">Our approach</Eyebrow>
              <SectionTitle>How we work is written into our name.</SectionTitle>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-background/65">
                Six principles we hold ourselves to on every project, from the first call to launch day.
              </p>
            </Reveal>

            {/* Pinned word: the active principle's letter lights up */}
            <div aria-hidden className="mt-12 hidden lg:block">
              <p className="flex font-display text-[5.5rem] font-extrabold leading-none tracking-tight xl:text-[6.5rem]">
                {approach.map((a, i) => (
                  <motion.span
                    key={a.letter}
                    animate={{
                      color: i === active ? "#FEC107" : "rgba(255,255,255,0.12)",
                      y: i === active ? -6 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    {a.letter}
                  </motion.span>
                ))}
              </p>
              <div className="mt-5 h-14">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="text-sm font-bold uppercase tracking-[0.18em] text-primary"
                  >
                    {String(active + 1).padStart(2, "0")} / {String(approach.length).padStart(2, "0")} ·{" "}
                    {approach[active].title}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <ol aria-label="Levion principles">
            {approach.map((a, i) => (
              <Row key={a.letter} a={a} index={i} active={i === active} onActive={setActive} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default Approach;
