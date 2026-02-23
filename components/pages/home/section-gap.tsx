export function HomeTheGap() {
  return (
    <section className="theme-midnight">
      <div className="section-wrapper py-20">
        <div className="container">
          {/* Header + Stat */}
          <div className="flex flex-col md:flex-row py-20 gap-20">
            <div className="max-w-4xl">
              <div className="mb-8">
                <h2 className="w-full text-pretty">
                  AI is creating the biggest operational advantage in a generation. Most companies are watching it happen.
                </h2>
              </div>

              <div className="flex flex-col gap-4 max-w-2xl text-pretty text-base">
                <p>
                  The companies pulling ahead right now aren't the biggest ones. They're the ones who figured out how to make AI do real work.
                </p>
                <p>
                  Not chatbots. Not copilots bolted onto existing tools. Agents that run workflows, make decisions, and compound over time.
                </p>
                <p>
                  The difference between those companies and everyone else isn't budget or talent. It's that someone designed how AI fits into the way they actually operate. That's the hard part. That's the part almost everyone skips.
                </p>
              </div>
            </div>

            {/* Statistic */}
            <div className="border-l border-foreground/5 pl-6 flex flex-col justify-start shrink-0">
              <p className="text-xs uppercase tracking-[0.15em] font-semibold mb-4">
                Failure Rate
              </p>
              <span className="font-mono text-5xl leading-none">
                88%
              </span>
              <p className="text-sm mt-4 opacity-70 max-w-[200px]">
                of AI projects never reach production
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="py-20">
            <p className="text-xs uppercase tracking-widest text-accent mb-8">
              What We Do
            </p>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              <article className="relative">
                <h3 className="mb-5">Agent Deployment</h3>
                <p className="text-sm opacity-70">
                  We build agents that replace real workflows. Not prototypes. Not
                  pilots. Production systems, in your stack, doing the work.
                </p>
              </article>
              <article className="relative">
                <h3 className="mb-5">AI Strategy</h3>
                <p className="text-sm opacity-70">
                  Before you build anything, you need to know where to start. We
                  audit your operations, identify the highest-value opportunities,
                  and give you a sequenced roadmap you can execute against.
                </p>
              </article>
              <article className="relative">
                <h3 className="mb-5">Measurement + Optimization</h3>
                <p className="text-sm opacity-70">
                  Shipping is not the finish line. We instrument everything, monitor
                  agent behavior, and improve performance over time. What we build
                  keeps working.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
