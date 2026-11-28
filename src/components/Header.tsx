import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, Menu } from "lucide-react";
import logo from "@/assets/levion_studio_logo.png";
import { navItems } from "@/data/site";
import { Container } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        // Fully transparent: no fill or border. Once scrolled, a blur keeps the links legible over content.
        "sticky top-0 z-50 w-full bg-transparent transition-[backdrop-filter] duration-300",
        scrolled && "backdrop-blur-xl backdrop-saturate-150",
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="Levion Studio home" className="shrink-0">
          <img src={logo} alt="Levion Studio" width={189} height={87} className="h-10 w-auto md:h-[52px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Button key={item.to} asChild variant="ghost" size="sm" className="font-medium text-foreground/70 hover:bg-secondary hover:text-foreground">
              <Link to={item.to}>{item.label}</Link>
            </Button>
          ))}
          <Button asChild variant="dark" className="ml-3">
            <Link to="/contact">
              Book a call <ArrowRight />
            </Link>
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-label="Open menu">
              <Menu className="!size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full max-w-xs flex-col">
            <SheetHeader>
              <SheetTitle className="text-left font-display">Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Main" className="mt-6 flex flex-col">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} className="border-b border-border py-4 text-lg font-medium">
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button asChild variant="dark" size="lg" className="mt-auto">
              <Link to="/contact">
                Book a call <ArrowRight />
              </Link>
            </Button>
          </SheetContent>
        </Sheet>
      </Container>
    </motion.header>
  );
};

export default Header;
