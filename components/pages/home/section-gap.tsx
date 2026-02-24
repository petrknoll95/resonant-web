export function HomeTheGap() {
  return (
    <section className="theme-terracotta">
      <div className="section-wrapper py-20">
        <div className="container">
          {/* Header + Stat */}
          <div className="flex flex-col md:flex-row py-20 gap-20">
            <div className="max-w-4xl">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl lg:text-4xl max-w-3xl text-pretty">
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
        </div>
      </div>
    </section>
  );
}
