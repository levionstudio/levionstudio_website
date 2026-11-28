import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { practices } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Services = () => (
  <section id="services" className="scroll-mt-20 bg-secondary">
    <Container className="py-20 md:py-28">
      <Tabs defaultValue={practices[0].id}>
        <Reveal className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow>What we provide</Eyebrow>
            <SectionTitle className="max-w-2xl">
              Everything you need to build a product and grow it.
            </SectionTitle>
          </div>
          <TabsList className="h-auto w-fit rounded-full border border-border bg-background p-1">
            {practices.map((p) => (
              <TabsTrigger
                key={p.id}
                value={p.id}
                className="rounded-full px-5 py-2 text-sm font-bold data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:shadow-none"
              >
                {p.tab}
                <span className="hidden font-medium opacity-70 sm:inline">&nbsp;· {p.eyebrow}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Reveal>

        {practices.map((p) => (
          <TabsContent key={p.id} value={p.id} className="mt-12 focus-visible:ring-offset-secondary">
            <div className="mb-8 grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end">
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{p.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{p.description}</p>
            </div>

            <Stagger key={p.id} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
              {p.items.map(({ icon: Icon, color, name, text }) => (
                <StaggerItem key={name} className="h-full">
                  <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5">
                    <Icon
                      className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                      style={{ color }}
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <h4 className="mt-5 font-display text-lg font-bold">{name}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </TabsContent>
        ))}
      </Tabs>

      <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center md:p-8">
        <p className="text-lg">
          <span className="font-bold">Not sure what you need?</span>{" "}
          <span className="text-muted-foreground">Tell us the problem. We'll recommend the right mix.</span>
        </p>
        <Button asChild variant="dark" className="shrink-0">
          <Link to="/contact">
            Talk to us <ArrowRight />
          </Link>
        </Button>
      </Reveal>
    </Container>
  </section>
);

export default Services;
