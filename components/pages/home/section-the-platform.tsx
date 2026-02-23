"use client";

import { Carousel, CarouselSlide } from "@/components/ui/carousel";

const features = [
  {
    title: "Visibility",
    description:
      "See every agent interaction as it happens. Know when something is drifting before it becomes a problem.",
  },
  {
    title: "Training",
    description:
      "Feed new data, new policies, new edge cases back into your agents without a re-deployment cycle.",
  },
  {
    title: "Behavior",
    description:
      "Set guardrails. Define escalation paths. Control what your agents can and cannot do, in plain language.",
  },
  {
    title: "Governance",
    description:
      "Audit logs, role-based access, and compliance reporting. Everything you need to show your board you are running this responsibly.",
  },
];

export function HomeThePlatform() {
  return (
    <section className="theme-midnight">
      <div className="section-wrapper py-20">
        <div className="container">
          {/* Header */}
          <div className="py-20">
            <p className="text-xs uppercase tracking-widest text-accent mb-8">
              Proprietary Platform
            </p>
            <h2 className="max-w-4xl mb-8">
              The reason our agents work when others do not.
            </h2>
            <div className="flex flex-col gap-4 max-w-2xl text-pretty text-base">
              <p>
                Every agent deployment firm can ship an agent. Very few can tell
                you what that agent is doing six months later. Frequency is the
                platform we built to change that. It gives you real-time
                visibility into agent behavior, the ability to retrain on new
                data, and governance controls that keep everything inside your
                guardrails.
              </p>
              <p>
                We built it for our own deployments. Most clients never need to
                think about it. But it is the reason we can make commitments
                that other firms cannot.
              </p>
            </div>
          </div>

          {/* Feature Carousel */}
          <div className="py-20 border-t border-foreground/10">
            <Carousel
              options={{ align: "start", loop: false }}
              showNavigation={false}
            >
              {features.map((feature) => (
                <CarouselSlide
                  key={feature.title}
                  className="flex-[0_0_280px] md:flex-[0_0_320px] pr-6"
                >
                  <article className="h-full">
                    <div className="aspect-3/4 bg-foreground/5 rounded-lg mb-6" />
                    <h3 className="text-xl mb-4">{feature.title}</h3>
                    <p className="text-sm opacity-70">{feature.description}</p>
                  </article>
                </CarouselSlide>
              ))}
            </Carousel>

            <p className="text-sm opacity-50 mt-12 max-w-xl">
              Frequency is available as a standalone platform for teams that
              want to manage their own agents. Most clients find that working
              with us is simpler.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
