import { Container } from "../components/container";

function IconLinkedIn() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-label="LinkedIn">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-label="X">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-label="YouTube">
      <path fill="white" d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="#171717" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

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
              <IconLinkedIn />
              <IconX />
              <IconYouTube />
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
