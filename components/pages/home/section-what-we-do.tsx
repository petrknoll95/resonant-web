export function HomeWhatWeDo() {
  return (
    <section className="theme-terracotta bg-background-light!">
      <div className="section-wrapper py-20">
        <div className="container">
          <p className="text-xs uppercase tracking-widest text-accent mb-8">
            What We Do
          </p>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <article className="relative">
              <h3 className="text-xl mb-5">Agent Deployment</h3>
              <p className="text-sm opacity-70">
                We build agents that replace real workflows. Not prototypes. Not
                pilots. Production systems, in your stack, doing the work.
              </p>
            </article>
            <article className="relative">
              <h3 className="text-xl mb-5">AI Strategy</h3>
              <p className="text-sm opacity-70">
                Before you build anything, you need to know where to start. We
                audit your operations, identify the highest-value opportunities,
                and give you a sequenced roadmap you can execute against.
              </p>
            </article>
            <article className="relative">
              <h3 className="text-xl mb-5">Measurement + Optimization</h3>
              <p className="text-sm opacity-70">
                Shipping is not the finish line. We instrument everything, monitor
                agent behavior, and improve performance over time. What we build
                keeps working.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
