import { faqs } from "@/data/site";
import { Container, Eyebrow, SectionTitle } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/**
 * Two columns sharing one top edge: the "FAQ" label on the left and the first question on the right
 * start on the same line (no rule above the first question, no top padding on it).
 */
const FAQ = () => (
  <section id="faq" className="scroll-mt-20 border-t border-border">
    <Container className="grid items-start gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <Reveal className="lg:sticky lg:top-28">
        <Eyebrow className="leading-none">FAQ</Eyebrow>
        <SectionTitle>Questions, answered.</SectionTitle>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          What clients usually ask before we start working together.
        </p>

      </Reveal>

      <Reveal delay={0.1}>
        <Accordion type="single" collapsible defaultValue="item-0">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger
                className={`gap-6 pb-6 text-left font-display text-lg font-bold leading-snug hover:no-underline md:text-xl [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-muted-foreground [&[data-state=open]>svg]:text-gold-deep ${i === 0 ? "-mt-1 pt-0" : "pt-6"}`}
              >
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-7 pr-11 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Container>
  </section>
);

export default FAQ;
