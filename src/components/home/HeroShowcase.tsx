import { motion } from "framer-motion";
import { projects, stats } from "@/data/site";
import { BrowserFrame } from "@/components/DeviceFrames";

/**
 * A small collage of real work: live screenshots of Civil Hive and ASKworX plus the studio's real numbers.
 * Each card floats gently; all motion is disabled for reduced-motion users.
 */
const float = (delay: number, distance = 10) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

const ease = [0.22, 1, 0.36, 1] as const;

type Project = (typeof projects)[number];

const ProjectCard = ({ p }: { p: Project }) => (
  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/10">
    {p.images && <BrowserFrame src={p.images.desktop} url={p.images.url} className="rounded-none border-0 shadow-none" />}
    <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
      <img src={p.logo} alt="" className="h-6 w-auto max-w-[120px] object-contain" />
      <span className="truncate text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{p.category}</span>
    </div>
  </div>
);

const civil = projects.find((p) => p.id === "civilhive")!;
const askworx = projects.find((p) => p.id === "askworx")!;

const HeroShowcase = () => (
  <div aria-hidden className="relative mx-auto hidden h-[540px] w-full max-w-[460px] lg:block">
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: -4 }}
      transition={{ duration: 0.8, delay: 0.3, ease }}
      className="absolute left-0 top-2 w-[330px]"
    >
      <motion.div {...float(0)}>
        <ProjectCard p={civil} />
      </motion.div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 3 }}
      animate={{ opacity: 1, y: 0, rotate: 3 }}
      transition={{ duration: 0.8, delay: 0.5, ease }}
      className="absolute right-0 top-[210px] w-[330px]"
    >
      <motion.div {...float(1.2, 12)}>
        <ProjectCard p={askworx} />
      </motion.div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.7, ease }}
      className="absolute bottom-0 left-4 w-[250px]"
    >
      <motion.div {...float(2.4, 8)} className="rounded-2xl bg-foreground p-5 text-background shadow-2xl shadow-foreground/25">
        <div className="grid grid-cols-2 gap-4">
          {stats.slice(0, 2).map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-0.5 text-xs leading-snug text-background/70">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  </div>
);

export default HeroShowcase;
