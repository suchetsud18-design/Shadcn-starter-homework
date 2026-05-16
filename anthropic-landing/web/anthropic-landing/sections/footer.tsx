import { Container } from "../components/container";


const footerColumns = [
  {
    sections: [
      {
        title: "Products",
        links: [
          "Claude", "Claude Code", "Claude Code for Enterprise", "Claude Cowork",
          "Claude Security", "Claude for Chrome", "Claude for Slack",
          "Claude for Microsoft 365", "Skills", "Max plan", "Team plan",
          "Enterprise plan", "Download app", "Pricing", "Log in to Claude",
        ],
      },
      { title: "Models", links: ["Mythos Preview", "Opus", "Sonnet", "Haiku"] },
    ],
  },
  {
    sections: [
      {
        title: "Solutions",
        links: [
          "AI agents", "Code modernization", "Coding", "Customer support",
          "Education", "Financial services", "Government", "Healthcare",
          "Legal", "Life sciences", "Nonprofits", "Security", "Small business",
        ],
      },
      {
        title: "Claude Platform",
        links: [
          "Overview", "Developer docs", "Pricing", "Marketplace",
          "Regional compliance", "Claude on AWS", "Google Cloud's Vertex AI",
          "Microsoft Foundry", "Console login",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Resources",
        links: [
          "Blog", "Claude partner network", "Community", "Connectors", "Courses",
          "Customer stories", "Engineering at Anthropic", "Events",
          "Inside Claude Code", "Inside Claude Cowork", "Plugins",
          "Powered by Claude", "Service partners", "Startups program",
          "Tutorials", "Use cases",
        ],
      },
      { title: "Help and security", links: ["Availability", "Status", "Support center"] },
    ],
  },
  {
    sections: [
      {
        title: "Company",
        links: [
          "Anthropic", "Careers", "Economic Futures", "Research", "News",
          "Claude's Constitution", "Responsible Scaling Policy",
          "Security and compliance", "Transparency",
        ],
      },
      {
        title: "Terms and policies",
        links: [
          "Privacy choices", "Privacy policy",
          "Consumer health data privacy policy", "Responsible disclosure policy",
          "Terms of service: Commercial", "Terms of service: Consumer",
          "Usage policy",
        ],
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#171717]">
      <Container className="flex flex-col lg:flex-row items-start py-10 md:py-14 lg:py-20 gap-10 lg:gap-0">
        <div className="flex flex-col shrink-0 lg:w-[297.52px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Anthropic"
            src="/footer-logo.svg"
            className="h-[32px] w-[45px] object-contain"
          />
          <div className="flex flex-col">
            <p className="text-xs font-normal text-[#737373] leading-4">
              &copy; 2026 Anthropic PBC
            </p>
            <div className="flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social-linkedin.svg" alt="LinkedIn" className="size-6" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social-x.svg" alt="X" className="size-6" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social-yt.svg" alt="YouTube" className="size-6" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 flex-1 gap-8 lg:gap-0 w-full lg:w-auto">
          {footerColumns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-8 lg:gap-10">
              {col.sections.map((section) => (
                <div key={section.title} className="flex flex-col gap-2">
                  <p className="text-xs font-medium text-white leading-4">
                    {section.title}
                  </p>
                  <div className="flex flex-col gap-3">
                    {section.links.map((link) => (
                      <p
                        key={link}
                        className="text-xs font-normal text-[#737373] leading-4 cursor-pointer hover:text-[#a3a3a3] transition-colors"
                      >
                        {link}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
