export function HomeWhatChanges() {
  return (
    <section className="theme-daylight">
      <div className="section-wrapper py-20">
        <div className="container">
          <div className="flex flex-col md:flex-row py-20 gap-20">
            <div className="max-w-4xl flex-1">
              <p className="text-xs uppercase tracking-widest text-foreground/50 mb-8 font-semibold">
                What Changes
              </p>
              <h2 className="mb-8 max-w-3xl">
                A year from now, your best people are doing the work only they can do.
              </h2>
              
              <div className="flex flex-col gap-6 max-w-2xl text-pretty text-base opacity-90">
                <p>
                  The work that required three people now runs on one agent. Your operations team stopped firefighting and started improving systems. You look at your competitors and realize they're still trying to figure out what you figured out twelve months ago.
                </p>
                <p>
                  This is not a projection. It is what our clients are experiencing. The ones who moved early.
                </p>
              </div>
            </div>

            <div className="md:w-1/3 shrink-0 flex flex-col justify-end">
              <blockquote className="border-l border-foreground/20 pl-6 py-2">
                <p className="text-xl mb-6 font-heading text-pretty">
                  "We thought we needed to hire. Turns out we needed Resonant."
                </p>
                <footer className="text-sm opacity-60">
                  VP of Operations, logistics company
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
