export function HomeSelectedWork() {
  const works = [
    {
      client: "PE-backed logistics company",
      stat: "40%",
      description: "Replaced 3 manual operations workflows with agents handling routing, exceptions, and vendor communication. 40 percent reduction in ops overhead. In production in 9 weeks.",
    },
    {
      client: "Regional financial services firm",
      stat: "6 hrs",
      description: "Deployed an AI underwriting assistant that cut initial review time from 4 days to 6 hours. Zero compliance incidents in 14 months of operation.",
    },
    {
      client: "National professional services firm",
      stat: "2,100 hrs",
      description: "Built an agent layer across 6 internal teams, including scheduling, client intake, and contract review. Estimated 2,100 hours recovered per quarter.",
    },
  ];

  return (
    <section className="theme-daylight">
      <div className="section-wrapper py-20">
        <div className="container border-t border-foreground/10 pt-20">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <h2 className="max-w-2xl">Selected Work</h2>
            <a href="#" className="text-sm font-medium border-b border-foreground/30 hover:border-foreground transition-colors pb-0.5">
              See all work
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {works.map((work, index) => (
              <article key={index} className="relative flex flex-col border-t border-foreground/10 pt-8">
                <p className="text-xs uppercase tracking-widest font-semibold mb-12">
                  {work.client}
                </p>
                <div className="mb-6">
                  <span className="font-mono text-5xl leading-none">
                    {work.stat}
                  </span>
                </div>
                <p className="text-sm opacity-80 mt-auto">
                  {work.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
