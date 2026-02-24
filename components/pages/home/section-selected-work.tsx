export function HomeSelectedWork() {
  const works = [
    {
      client: "Logistics Company",
      stat: "40%",
      description: "Reduction in operations overhead",
    },
    {
      client: "Financial Services",
      stat: "6 hrs",
      description: "Initial review time (down from 4 days)",
    },
    {
      client: "Professional Services",
      stat: "2.1k",
      description: "Hours recovered per quarter",
    },
  ];

  return (
    <section className="theme-daylight pb-20">
      <div className="section-wrapper py-20">
        <div className="container border-t border-foreground/10 pt-20">
          
          {/* Top section: Quote */}
          <div className="grid md:grid-cols-3 gap-4 mb-20 md:items-end">
            <h2 className="md:col-span-2 text-5xl font-heading leading-[1.1] tracking-tight text-balance">
              "We thought we needed to hire. Turns out we needed Resonant."
            </h2>
            <div className="md:col-span-1 flex flex-col items-start pb-2">
              <p className="text-xs text-foreground/60 mb-1">
                VP of Operations
              </p>
              <p className="font-semibold text-sm">
                Logistics Company
              </p>
            </div>
          </div>

          {/* Cards section */}
          <div className="grid md:grid-cols-3 gap-4">
            {works.map((work, index) => (
              <article
                key={index}
                className="card-light rounded-2xl flex flex-col justify-between min-h-[320px] text-foreground"
              >
                <div className="p-6 flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start gap-6">
                    <p className="text-sm opacity-80 max-w-[160px] leading-relaxed font-medium">
                      {work.description}
                    </p>
                    <p className="text-sm font-semibold tracking-wide text-right">
                      {work.client}
                    </p>
                  </div>
                  <div className="mt-12">
                    <span className="font-mono text-5xl lg:text-[66px] tracking-tighter leading-none">
                      {work.stat}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
