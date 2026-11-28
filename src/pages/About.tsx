import { Container, Eyebrow, Mark } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Separator } from "@/components/ui/separator";
import CtaBand from "@/components/CtaBand";
import { usePageTitle } from "@/hooks/use-page-title";

const chapters = [
  {
    label: "Our story",
    paragraphs: [
      "Levion Studio started with a simple realisation: businesses don't lack ideas, they lack the right execution. Design, technology and marketing too often work in silos. We saw the need for something more connected, a way to bring everything together with clarity and purpose.",
      "We built the studio on the belief that digital growth should be intentional, seamless and meaningful. Every project is approached as a problem to solve, not just something to deliver.",
      "At the core is our team of creative thinkers and problem-solvers. We challenge the obvious, simplify complexity and build solutions that are both thoughtful and effective.",
    ],
  },
  {
    label: "Our vision",
    paragraphs: [
      "A future where businesses grow with purpose and contribute meaningfully to the world around them. We collaborate with brands that want to build something valuable, not just for themselves but for the communities they serve.",
      "Businesses should operate with clarity, efficiency and impact. By combining technology, design and strategy, we help brands build strong foundations so they can focus on delivering real value to their customers.",
    ],
  },
  {
    label: "Our mission",
    paragraphs: [
      "To help businesses turn their ideas into thoughtful digital products, brands and platforms that create lasting value.",
      "Through strategy, technology and creative thinking, we partner with organisations to simplify complex challenges and build solutions that drive growth. We aim to be a long-term partner in the journey of the brands we work with, not just a service provider.",
    ],
  },
];

const About = () => {
  usePageTitle("About");
  return (
    <>
      <section>
        <Container className="pb-16 pt-14 md:pb-24 md:pt-24">
          <Reveal>
            <Eyebrow>About Levion Studio</Eyebrow>
            <h1 className="relative z-0 mt-6 max-w-4xl font-display text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              Partners in growth, <Mark delay={0.5}>not just</Mark> a vendor.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
              Today, Levion Studio is more than a digital studio. We help brands move forward with clarity,
              purpose and real impact.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          {chapters.map((c, i) => (
            <div key={c.label}>
              <Separator />
              <Reveal className="grid gap-6 py-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16 md:py-16">
                <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">{c.label}</h2>
                <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
                  {c.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>
              {i === chapters.length - 1 && <Separator />}
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  );
};

export default About;
