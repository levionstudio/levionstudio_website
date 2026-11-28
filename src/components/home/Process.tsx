import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, FileCheck2, PhoneCall, Rocket } from "lucide-react";
import { steps } from "@/data/site";
import { Container, Eyebrow, Mark } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

const icons = [PhoneCall, FileCheck2, Rocket];
const notes = ["Takes 5 minutes to book", "Scope, timeline and cost", "Onboarding and kickoff"];
const ease = [0.65, 0, 0.35, 1] as const;

/**
 * The three steps as a timeline: a gold line draws across (down, on phones) as the section scrolls in,
 * and each step lights up when the line reaches it.
 */
const Process = () => (
  <section className="relative border-t border-border bg-background">

    <Container className="relative py-20 md:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Getting started</Eyebrow>
        <h2 className="relative z-0 mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-5xl">
          From first call to kickoff in <Mark>three steps.</Mark>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Your time is valuable, so we keep this simple. Our team guides you through the whole process, from
          start to finish.
        </p>
      </Reveal>

      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="relative mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8"
      >
        {/* Track + animated progress: horizontal on desktop, vertical on phones */}
        <span aria-hidden className="absolute left-7 top-7 h-[calc(100%-3.5rem)] w-px bg-border md:left-[16.66%] md:right-[16.66%] md:h-px md:w-auto" />
        <motion.span
          aria-hidden
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.4, ease } } }}
          className="absolute left-7 top-7 h-[calc(100%-3.5rem)] w-px origin-top bg-primary md:hidden"
        />
        <motion.span
          aria-hidden
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease } } }}
          className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px origin-left bg-primary md:block"
        />

        {steps.map((s, i) => {
          const Icon = icons[i];
          return (
            <motion.li
              key={s.title}
              variants={{
                hidden: { opacity: 0.4, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.25 + i * 0.45 } },
              }}
              className="relative grid grid-cols-[3.5rem_1fr] gap-5 md:flex md:flex-col md:items-center md:text-center"
            >
              <motion.span
                variants={{
                  hidden: { scale: 0.8, backgroundColor: "#F4F4F1", color: "#8A8A85" },
                  show: {
                    scale: 1,
                    backgroundColor: "#FEC107",
                    color: "#121212",
                    transition: { type: "spring", stiffness: 300, damping: 18, delay: 0.25 + i * 0.45 },
                  },
                }}
                className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ring-8 ring-background"
              >
                <Icon className="h-6 w-6" aria-hidden />
              </motion.span>

              <div className="md:mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-deep">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground md:mx-auto md:max-w-xs">{s.text}</p>
                <p className="mt-4 inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                  {notes[i]}
                </p>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>

      <Reveal className="mt-16 flex flex-col items-center gap-3 md:mt-20">
        <Button asChild size="xl">
          <Link to="/contact">
            Book a free consultation <ArrowRight />
          </Link>
        </Button>
        <p className="text-sm text-muted-foreground">No commitment. You'll know the plan and cost before anything starts.</p>
      </Reveal>
    </Container>
  </section>
);

export default Process;
