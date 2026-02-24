const footerLinks = {
  services: {
    title: "Services",
    links: [
      { label: "Agent Deployment", href: "#" },
      { label: "AI Strategy", href: "#" },
      { label: "Measurement & Optimization", href: "#" },
      { label: "Custom Development", href: "#" },
      { label: "Training & Support", href: "#" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "Guides", href: "#" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

const legalLinks = [
  { label: "Terms", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "GitHub", href: "#" },
];

export function GlobalFooter() {
  return (
    <footer className="theme-terracotta bg-background">
      <div className="section-wrapper">
        <div className="container py-16 md:py-24">
          {/* Main footer content */}
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            {/* Link columns */}
            <div className="col-span-12">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {Object.values(footerLinks).map((section) => (
                  <div key={section.title}>
                    <span className="block text-sm opacity-50 mb-4">{section.title}</span>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="container py-6 border-t border-foreground/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Legal links */}
            <div className="flex flex-wrap gap-4 md:gap-6">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-4 md:gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* System status bar */}
        <div className="container py-6 border-t border-foreground/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="opacity-70">System status:</span>
              <span className="font-medium">Operational</span>
              <span className="size-2 rounded-full bg-green-500" />
            </div>
            <p className="text-sm opacity-70">
              © {new Date().getFullYear()} Resonant. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
