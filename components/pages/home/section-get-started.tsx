import { Button } from "@/components/ui/button";

export function HomeGetStarted() {
  return (
    <section className="theme-terracotta">
      <div className="section-wrapper py-32">
        <div className="container text-center flex flex-col items-center">
          <p className="text-xs uppercase tracking-widest text-accent mb-8 font-semibold">
            Get Started
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl max-w-3xl mb-8">
            The window is open. Not indefinitely.
          </h2>
          <p className="max-w-2xl text-pretty text-base opacity-80 mb-12">
            The companies taking ground right now are not the largest ones. They are the fastest ones. Let's talk about where you start.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/contact" size="lg">
              Let's talk
            </Button>
            <Button href="/work" variant="outline" size="lg">
              See our work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
