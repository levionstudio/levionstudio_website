import { AppWindow, Check, Cpu, Smartphone, Sparkles } from "lucide-react";
import { products } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Badge } from "@/components/ui/badge";

type Product = (typeof products)[number];

const typeIcon = {
  "Industrial software": Cpu,
  "AI software": Sparkles,
  "Web application": AppWindow,
  "Mobile app": Smartphone,
} as const;

const TypeLabel = ({ type, dark }: { type: Product["type"]; dark?: boolean }) => {
  const Icon = typeIcon[type as keyof typeof typeIcon];
  return (
    <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-primary" : "text-gold-deep"}`}>
      <Icon className="h-4 w-4" aria-hidden />
      {type}
    </p>
  );
};

/** The flagship: a dark, full-width card with real product facts. */
const Featured = ({ p }: { p: Product }) => (
  <article className="relative overflow-hidden rounded-3xl bg-foreground text-background">
    <div aria-hidden className="bg-grid-dark absolute inset-0" />
    <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/25 blur-[100px]" />

    <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
      <div>
        <TypeLabel type={p.type} dark />
        <h3 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{p.name}</h3>
        <p className="mt-2 font-display text-xl font-bold text-primary">{p.tagline}</p>
        <p className="mt-5 leading-relaxed text-background/70">{p.text}</p>
        <p className="mt-4 text-sm text-background/50">Built for {p.client}</p>

        {p.facts && (
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-background/10">
            {p.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse bg-foreground p-4">
                <dt className="mt-1 text-xs text-background/60">{f.label}</dt>
                <dd className="font-display text-2xl font-extrabold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-background/50">What it does</p>
        <ul className="mt-4 space-y-3.5">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 leading-relaxed">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                <Check className="h-3 w-3 text-foreground" strokeWidth={3} aria-hidden />
              </span>
              <span className="text-background/85">{f}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <li key={t} className="rounded-lg border border-background/15 px-3 py-1.5 text-xs font-medium text-background/70">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </article>
);

const ProductCard = ({ p }: { p: Product }) => (
  <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/5">
    <div className="flex items-start justify-between gap-3">
      <TypeLabel type={p.type} />
      {p.store && (
        <Badge className="shrink-0 gap-1 rounded-full px-2.5 py-1 font-bold hover:bg-primary">{p.store}</Badge>
      )}
    </div>
    <h3 className="mt-4 font-display text-2xl font-bold">{p.name}</h3>
    <p className="mt-1 font-medium">{p.tagline}</p>
    <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>

    <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
      {p.features.map((f) => (
        <li key={f} className="flex gap-2.5 text-sm leading-relaxed">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2.5} aria-hidden />
          {f}
        </li>
      ))}
    </ul>

    <p className="mt-6 border-t border-border pt-5 text-xs text-muted-foreground">{p.stack.join(" · ")}</p>
  </article>
);

const Products = () => {
  const featured = products.find((p) => p.featured);
  const rest = products.filter((p) => !p.featured);

  return (
    <section id="software" className="scroll-mt-20 bg-secondary">
      <Container className="py-20 md:py-28">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow>Software we've built</Eyebrow>
            <SectionTitle className="max-w-2xl">Industrial software, AI, web applications and mobile apps.</SectionTitle>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Products our clients run their business on every day, from the plant floor to the app store.
          </p>
        </Reveal>

        {featured && (
          <Reveal className="mt-12">
            <Featured p={featured} />
          </Reveal>
        )}

        <Stagger className="mt-6 grid gap-6 md:grid-cols-2" stagger={0.1}>
          {rest.map((p) => (
            <StaggerItem key={p.id} className="h-full">
              <ProductCard p={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default Products;
