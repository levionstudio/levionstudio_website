import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { contact } from "@/data/site";
import { Container } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

const CtaBand = () => (
  <section className="px-3 pb-3 sm:px-5 sm:pb-5">
    <div className="relative overflow-hidden rounded-[2rem] bg-foreground text-background">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-[110px]" />
      <div aria-hidden className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />

      <Container className="relative py-20 text-center md:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-6xl">
            Have a project in mind? <span className="text-primary">Let's build it.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-background/70">
            Tell us what you're building. One free consultation gets you a clear plan, timeline and cost.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="xl">
              <Link to="/contact">
                Book a free consultation <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="border-background/25 bg-transparent text-background hover:border-background hover:bg-transparent"
            >
              <a href={`mailto:${contact.email}`}>
                <Mail /> {contact.email}
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </div>
  </section>
);

export default CtaBand;
