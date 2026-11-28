import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Container, Eyebrow } from "@/components/primitives";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { usePageTitle } from "@/hooks/use-page-title";

const NotFound = () => {
  usePageTitle("Page not found");
  return (
    <section>
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-20">
        <Reveal>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight md:text-7xl">This page doesn't exist.</h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            The link may be broken or the page may have moved. Head back to the homepage to find what you need.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/">
              <ArrowLeft /> Back to homepage
            </Link>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
};

export default NotFound;
