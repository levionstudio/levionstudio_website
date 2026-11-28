import { Quote } from "lucide-react";
import { clients, testimonials } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const logoFor = (company: string) => clients.find((c) => c.name === company)?.src;

const Testimonials = () => (
  <section id="reviews" className="scroll-mt-20">
    <Container className="py-16 md:py-20">
      <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Eyebrow>Client reviews</Eyebrow>
          <SectionTitle className="max-w-2xl">What our clients say.</SectionTitle>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Founders and teams we've built marketplaces, platforms and industrial software with.
        </p>
      </Reveal>

      <Stagger className="mt-10 grid gap-5 md:grid-cols-2" stagger={0.1}>
        {testimonials.map((t) => {
          const logo = logoFor(t.company);
          return (
            <StaggerItem key={t.name} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/5 md:p-7">
                <Quote className="h-5 w-5 fill-primary text-primary" aria-hidden />
                <blockquote className="mt-3 flex-1 leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
                  <span>
                      <span className="block font-bold">{t.name}</span>
                      <span className="block text-muted-foreground">{t.company}</span>
                  </span>
                  {logo && <img src={logo} alt="" className="h-7 w-auto max-w-[100px] object-contain" />}
                </figcaption>
              </figure>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Container>
  </section>
);

export default Testimonials;
