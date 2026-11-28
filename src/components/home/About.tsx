import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { stats } from "@/data/site";
import { Container, Eyebrow, Mark, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

/** Counts a stat like "20+" up from 0 when it enters the viewport, keeping its prefix/suffix. */
const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\D*)(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || !match || !ref.current) return;
    const [, pre, num, post] = match;
    const node = ref.current;
    const controls = animate(0, Number(num), {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => (node.textContent = `${pre}${Math.round(v)}${post}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return <span ref={ref}>{value}</span>;
};

const About = () => (
  <section>
    <Container className="grid gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
      <Reveal>
        <Eyebrow>Who we are</Eyebrow>
        <SectionTitle className="relative z-0">
          We turn ideas into digital products that drive <Mark>real growth.</Mark>
        </SectionTitle>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/75">
          <p>
            Levion Studio is a digital studio specialising in branding, software development and growth
            systems.
          </p>
          <p>
            We believe great work comes from care, creativity and attention to detail. Every project gets
            the same focus, whether it's a launch website or a platform handling thousands of daily
            transactions.
          </p>
        </div>
      </Reveal>

      <Stagger as="dl" className="grid grid-cols-1 self-center border-l border-t border-border sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="flex flex-col-reverse justify-end border-b border-r border-border p-6 md:p-8">
            <dt className="mt-3 text-sm leading-snug text-muted-foreground">{s.label}</dt>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums tracking-tight md:text-6xl">
              <CountUp value={s.value} />
            </dd>
          </StaggerItem>
        ))}
      </Stagger>
    </Container>
  </section>
);

export default About;
