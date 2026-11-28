import { Cloud } from "lucide-react";
import { industries, stack } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

/** Renders a simple-icons logo in its brand colour; near-black brands use the text colour. */
const BrandLogo = ({ logo }: { logo: (typeof stack)[number]["logo"] }) => {
  if (!logo) return <Cloud className="h-7 w-7" style={{ color: "#FF9900" }} aria-hidden />;
  const dark = parseInt(logo.hex, 16) < 0x333333;
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden fill={dark ? "currentColor" : `#${logo.hex}`}>
      <path d={logo.path} />
    </svg>
  );
};

const Header = ({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) => (
  <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <SectionTitle className="max-w-xl">{title}</SectionTitle>
    </div>
    <p className="max-w-sm text-muted-foreground">{text}</p>
  </Reveal>
);

/** Industries we've shipped for, and the technology we build with. */
const Capabilities = () => (
  <section className="bg-secondary">
    <Container className="py-20 md:py-28">
      <Header
        eyebrow="Industries"
        title={`Built for ${industries.length} industries.`}
        text="Different markets, same discipline: understand the business first, then build what moves it."
      />
      <Stagger
        as="ul"
        className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-5"
        stagger={0.03}
      >
        {industries.map(({ icon: Icon, color, name }) => (
          <StaggerItem as="li" key={name} className="group flex flex-col gap-4 bg-background p-5 md:p-6">
            <Icon
              className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
              style={{ color }}
              strokeWidth={1.75}
              aria-hidden
            />
            <span className="font-bold leading-snug">{name}</span>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-20 md:mt-24">
        <Header
          eyebrow="Technology"
          title="Modern tools, chosen for the job."
          text="Proven technology that's fast to build with, easy to hand over and cheap to run."
        />
        <Stagger
          as="ul"
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4 lg:grid-cols-6"
          stagger={0.02}
        >
          {stack.map((t) => (
            <StaggerItem as="li" key={t.name} className="group flex items-center gap-4 bg-background p-5">
              <span className="transition-transform duration-300 group-hover:scale-110">
                <BrandLogo logo={t.logo} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold">{t.name}</span>
                <span className="block text-xs text-muted-foreground">{t.group}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Container>
  </section>
);

export default Capabilities;
