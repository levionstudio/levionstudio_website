import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { clients, stats } from "@/data/site";
import { Container, Mark } from "@/components/primitives";
import { fadeUp } from "@/components/motion";
import { Button } from "@/components/ui/button";
import HeroShowcase from "@/components/home/HeroShowcase";

const offer = ["Websites", "Mobile apps", "Platforms & CRMs", "WhatsApp automation", "SEO", "Meta & Google Ads"];

const Hero = () => (
  <section className="relative overflow-hidden">
    <div aria-hidden className="bg-grid absolute inset-0" />
    <div
      aria-hidden
      className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/25 blur-[120px]"
    />

    <Container className="relative grid items-center gap-14 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
      <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 py-1.5 pl-2 pr-4 text-xs font-bold backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Taking on new projects
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="relative z-0 mt-6 font-display text-[clamp(3rem,8.5vw,6.75rem)] font-extrabold leading-[0.92] tracking-[-0.035em]"
        >
          Brands built <Mark delay={0.5}>better.</Mark>
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          We design and build websites, apps and platforms, then run the marketing that brings customers to
          them. One team, from the first sketch to the first sale.
        </motion.p>

        <motion.ul variants={fadeUp} aria-label="What we provide" className="mt-7 flex max-w-xl flex-wrap gap-x-5 gap-y-2">
          {offer.map((o) => (
            <li key={o} className="flex items-center gap-1.5 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 text-gold-deep" aria-hidden />
              {o}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/contact">
              Book a free consultation <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/#work">See our work</Link>
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex -space-x-3">
            {clients.slice(0, 5).map((c) => (
              <span
                key={c.name}
                className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-white p-1.5 shadow-sm"
              >
                <img src={c.src} alt="" className="max-h-full max-w-full object-contain" />
              </span>
            ))}
          </div>
          <p className="text-sm leading-snug text-muted-foreground">
            <span className="font-bold text-foreground">Trusted by {stats[0].value} brands</span>
            <br />
            {stats[1].value} projects across {stats[2].value} industries
          </p>
        </motion.div>
      </motion.div>

      <HeroShowcase />
    </Container>
  </section>
);

export default Hero;
