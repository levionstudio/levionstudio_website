import { ArrowUpRight, Smartphone } from "lucide-react";
import { examples, projects } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BrowserFrame } from "@/components/DeviceFrames";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Project = (typeof projects)[number];

/** A real screenshot of the live product in a browser window; a logo panel when there is none. */
const Showcase = ({ p }: { p: Project }) => {
  if (!p.images) {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden" style={{ background: `${p.accent}14` }}>
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <span className="relative rounded-2xl bg-white px-6 py-4 shadow-lg shadow-foreground/5 transition-transform duration-500 group-hover:scale-105">
          <img src={p.logo} alt={p.client} className="h-10 w-auto object-contain" />
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn("relative overflow-hidden px-6 pt-7 md:px-7 md:pt-8", "h-56 md:h-60")}
      style={{ background: `linear-gradient(160deg, ${p.accent}2e, ${p.accent}0a 70%)` }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />
      <BrowserFrame
        src={p.images.desktop}
        url={p.images.url}
        className="relative mx-auto transition-transform duration-700 ease-out group-hover:-translate-y-2"
      />
    </div>
  );
};

const ProjectCard = ({ p }: { p: Project }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow duration-300 hover:shadow-2xl hover:shadow-foreground/10">
    <Showcase p={p} />

    <div className="flex flex-1 flex-col border-t border-border p-6 md:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{p.category}</p>
        {p.images && <img src={p.logo} alt={p.client} className="h-7 w-auto max-w-[120px] object-contain" />}
      </div>
      <h3 className={cn("mt-3 font-display font-bold leading-snug", "text-xl md:text-2xl")}>
        {p.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.text}</p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.images?.app && (
          <Badge className="gap-1 rounded-full px-2.5 py-1 font-bold hover:bg-primary">
            <Smartphone className="h-3 w-3" aria-hidden /> Live on Google Play
          </Badge>
        )}
        {p.deliverables.map((d) => (
          <Badge key={d} variant="secondary" className="rounded-full px-2.5 py-1 font-bold hover:bg-secondary">
            {d}
          </Badge>
        ))}
      </div>

      <div className="mt-5 flex min-h-[3.4rem] items-start justify-between gap-4 border-t border-border pt-5">
        <p className="text-xs text-muted-foreground">{p.stack.join(" · ")}</p>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold hover:underline"
          >
            Visit site <ArrowUpRight className="h-4 w-4" aria-hidden />
            <span className="sr-only">for {p.client} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  </article>
);

const Work = () => (
  <section id="work" className="scroll-mt-20">
    <Container className="py-20 md:py-28">
      <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Eyebrow>Selected work</Eyebrow>
          <SectionTitle className="max-w-2xl">Real products, live with real customers.</SectionTitle>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Marketplaces, apps, platforms and online stores we've designed, built and launched. Every screenshot
          is the live product.
        </p>
      </Reveal>

      <Stagger className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.12}>
        {projects.map((p) => (
          <StaggerItem key={p.id} className="h-full">
            <ProjectCard p={p} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-16">
        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">More examples</h3>
      </Reveal>
      <Stagger as="ul" className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
        {examples.map((e) => (
          <StaggerItem as="li" key={e.client}>
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/10"
            >
              <div className="overflow-hidden border-b border-border">
                <img
                  src={e.image}
                  alt={`${e.client} website`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <span>
                  <span className="block text-sm font-bold">{e.client}</span>
                  <span className="block text-xs text-muted-foreground">{e.kind}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden
                />
              </div>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Container>
  </section>
);

export default Work;
