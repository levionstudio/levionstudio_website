import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import logo from "@/assets/levion_studio_logo.png";
import { contact, practices, projects } from "@/data/site";
import { Container } from "@/components/primitives";

const socialIcons = { Instagram, LinkedIn: Linkedin, Facebook } as const;

const services = practices.flatMap((p) => p.items.slice(0, 3).map((i) => i.name));

const company = [
  { label: "Services", to: "/#services" },
  { label: "Software", to: "/#software" },
  { label: "Approach", to: "/#approach" },
  { label: "Reviews", to: "/#reviews" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{children}</h2>
);

const linkClass = "text-sm text-foreground/80 transition-colors hover:text-foreground";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-border bg-background">
    <Container className="grid gap-12 pb-12 pt-16 sm:grid-cols-3 md:pt-20 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-10">
      <div className="max-w-sm sm:col-span-3 lg:col-span-1">
        <img src={logo} alt="Levion Studio" width={189} height={87} className="h-12 w-auto" />
        <p className="mt-5 leading-relaxed text-muted-foreground">
          A digital studio that designs, builds and markets websites, apps and software for growing businesses.
        </p>

        <ul className="mt-7 space-y-3 text-sm">
          <li>
            <a href={`mailto:${contact.email}`} className="group inline-flex items-center gap-3 font-medium">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-primary">
                <Mail className="h-4 w-4" aria-hidden />
              </span>
              {contact.email}
            </a>
          </li>
          {contact.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="group inline-flex items-center gap-3 font-medium">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-primary">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                {p.display}
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-7 flex gap-2">
          {contact.socials.map((s) => {
            const Icon = socialIcons[s.label as keyof typeof socialIcons];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Levion Studio on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-all hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <Heading>Services</Heading>
        <ul className="mt-5 space-y-3">
          {services.map((s) => (
            <li key={s}>
              <Link to="/#services" className={linkClass}>
                {s}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <Heading>Work</Heading>
        <ul className="mt-5 space-y-3">
          {projects.map((p) => (
            <li key={p.id}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${linkClass}`}>
                  {p.client}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
              ) : (
                <span className="text-sm text-foreground/80">{p.client}</span>
              )}
            </li>
          ))}
          <li>
            <Link to="/#work" className="text-sm font-bold underline-offset-4 hover:underline">
              See all work
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <Heading>Company</Heading>
        <ul className="mt-5 space-y-3">
          {company.map((c) => (
            <li key={c.to}>
              <Link to={c.to} className={linkClass}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>

    {/* Oversized wordmark, fading into the page */}
    <Container>
      <p
        aria-hidden
        className="select-none bg-gradient-to-b from-foreground/[0.09] to-transparent bg-clip-text whitespace-nowrap text-center font-display text-[clamp(2.5rem,15.5vw,11.5rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-transparent"
      >
        Levion Studio
      </p>
    </Container>

    <div className="border-t border-border">
      <Container className="flex flex-col-reverse items-start justify-between gap-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Levion Studio. All rights reserved.</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center gap-2 font-medium text-foreground/80 hover:text-foreground"
        >
          Back to top
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-all group-hover:-translate-y-0.5 group-hover:border-foreground">
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </span>
        </button>
      </Container>
    </div>
  </footer>
);

export default Footer;
