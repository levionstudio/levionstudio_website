import { Mail, Phone } from "lucide-react";
import { contact, steps } from "@/data/site";
import { Container, Eyebrow, Mark } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Separator } from "@/components/ui/separator";
import ContactForm from "@/components/ContactForm";
import { usePageTitle } from "@/hooks/use-page-title";

const Contact = () => {
  usePageTitle("Contact");
  return (
    <section>
      <Container className="grid gap-12 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="relative z-0 mt-6 font-display text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            Let's <Mark delay={0.45}>talk.</Mark>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/75">
            Whether you have a clear brief or are still exploring ideas, send us a message. We keep things
            simple, clear and focused on what works.
          </p>

          <ul className="mt-10 space-y-4">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 font-medium hover:underline">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                {contact.email}
              </a>
            </li>
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex items-center gap-3 font-medium hover:underline">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  {p.display}
                </a>
              </li>
            ))}
          </ul>

          <Separator className="my-10" />

          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">What happens next</h2>
          <ol className="mt-5 space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold">
                  {i + 1}
                </span>
                <div>
                  <p className="font-bold">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
};

export default Contact;
