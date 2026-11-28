import { clients, stats } from "@/data/site";
import { Container } from "@/components/primitives";

/** Infinite logo strip. The list is rendered twice so the -50% translate loops seamlessly. */
const Clients = () => (
  <section id="clients" aria-label="Clients" className="scroll-mt-20 border-y border-border bg-background py-10 md:py-12">
    <Container>
      <p className="text-center text-sm font-medium text-muted-foreground">
        Trusted by <span className="font-bold text-foreground">{stats[0].value} brands</span> in real estate,
        construction, fintech, healthcare, retail and more
      </p>
    </Container>
    <div className="group mask-fade-x mt-8 overflow-hidden">
      <ul className="flex w-max animate-marquee items-center gap-14 pr-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none md:gap-20 md:pr-20">
        {[...clients, ...clients].map((c, i) => (
          <li key={`${c.name}-${i}`} aria-hidden={i >= clients.length} className="shrink-0">
            <img
              src={c.src}
              alt={i < clients.length ? c.name : ""}
              loading="lazy"
              className="h-12 w-auto max-w-[170px] object-contain transition-transform duration-300 hover:scale-110 md:h-16"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Clients;
