import { ChevronDown, MoveRight } from "lucide-react";

// Figma asset URLs — expire 2026-05-23
const GLASSWING_IMG =
  "https://www.figma.com/api/mcp/asset/b99b8e0e-e001-4e3e-801e-7836d3160367";
const FOOTER_LOGO =
  "https://www.figma.com/api/mcp/asset/4f544023-89cd-473d-a6e4-f7a2087a8873";
const SOCIAL_LINKEDIN =
  "https://www.figma.com/api/mcp/asset/8db65726-24bc-4e46-9652-2a1e236e88e1";
const SOCIAL_X =
  "https://www.figma.com/api/mcp/asset/27e0d33c-eea7-4cb3-a8dd-40f1977928f9";
const SOCIAL_YT =
  "https://www.figma.com/api/mcp/asset/9fcf6a84-5343-4351-8c9b-3cbc1365b3e1";

const releases = [
  {
    title: "Claude Opus 4.7",
    description:
      "Introducing a smarter, more capable Opus for coding, agents, vision, and complex professional work.",
    hasModelLink: true,
    date: "April 16, 2026",
    category: "Announcements",
    cta: "Read announcement",
  },
  {
    title: "Claude is a space to think",
    description:
      "No ads. No sponsored content. Just genuinely helpful conversations.",
    hasModelLink: false,
    date: "February 4, 2026",
    category: "Announcements",
    cta: "Read the post",
  },
  {
    title: "Claude on Mars",
    description:
      "The first AI-assisted drive on another planet. Claude helped NASA's Perseverance rover travel four hundred meters on Mars.",
    hasModelLink: false,
    date: "January 30, 2026",
    category: "Announcements",
    cta: "Read the story",
  },
];

const articles = [
  { title: "Core views on AI safety", category: "Announcements" },
  {
    title: "Anthropic's Responsible Scaling Policy",
    category: "Alignment Science",
  },
  {
    title: "Anthropic Academy: Build and Learn with Claude",
    category: "Education",
  },
  { title: "Anthropic's Economic Index", category: "Economic Research" },
  { title: "Claude's Constitution", category: "Announcements" },
];

const footerColumns = [
  {
    sections: [
      {
        title: "Products",
        links: [
          "Claude",
          "Claude Code",
          "Claude Code for Enterprise",
          "Claude Cowork",
          "Claude Security",
          "Claude for Chrome",
          "Claude for Slack",
          "Claude for Microsoft 365",
          "Skills",
          "Max plan",
          "Team plan",
          "Enterprise plan",
          "Download app",
          "Pricing",
          "Log in to Claude",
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
          "AI agents",
          "Code modernization",
          "Coding",
          "Customer support",
          "Education",
          "Financial services",
          "Government",
          "Healthcare",
          "Legal",
          "Life sciences",
          "Nonprofits",
          "Security",
          "Small business",
        ],
      },
      {
        title: "Claude Platform",
        links: [
          "Overview",
          "Developer docs",
          "Pricing",
          "Marketplace",
          "Regional compliance",
          "Claude on AWS",
          "Google Cloud's Vertex AI",
          "Microsoft Foundry",
          "Console login",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Resources",
        links: [
          "Blog",
          "Claude partner network",
          "Community",
          "Connectors",
          "Courses",
          "Customer stories",
          "Engineering at Anthropic",
          "Events",
          "Inside Claude Code",
          "Inside Claude Cowork",
          "Plugins",
          "Powered by Claude",
          "Service partners",
          "Startups program",
          "Tutorials",
          "Use cases",
        ],
      },
      {
        title: "Help and security",
        links: ["Availability", "Status", "Support center"],
      },
    ],
  },
  {
    sections: [
      {
        title: "Company",
        links: [
          "Anthropic",
          "Careers",
          "Economic Futures",
          "Research",
          "News",
          "Claude's Constitution",
          "Responsible Scaling Policy",
          "Security and compliance",
          "Transparency",
        ],
      },
      {
        title: "Terms and policies",
        links: [
          "Privacy choices",
          "Privacy policy",
          "Consumer health data privacy policy",
          "Responsible disclosure policy",
          "Terms of service: Commercial",
          "Terms of service: Consumer",
          "Usage policy",
        ],
      },
    ],
  },
];

export default function LandingPage() {
  return (
    <div className="bg-[#f0eee6] min-h-screen text-[#0a0a0a]">

      {/* ── Navigation ── */}
      <nav className="flex items-center justify-between px-4 md:px-8 lg:px-20 h-[68px]">
        {/* Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anthropic-logo.png"
          alt="Anthropic"
          width={143}
          height={16}
          className="h-[16px] w-[143px] object-contain object-left"
        />

        {/* Nav links — desktop only */}
        <div className="hidden lg:flex items-center gap-1 px-4 py-4">
          {(
            [
              { label: "Research", dropdown: false },
              { label: "Economic Futures", dropdown: false },
              { label: "Commitments", dropdown: true },
              { label: "Learn", dropdown: true },
              { label: "News", dropdown: false },
            ] as { label: string; dropdown: boolean }[]
          ).map(({ label, dropdown }) => (
            <button
              key={label}
              className="flex items-center gap-2 h-9 px-4 py-2 rounded-lg text-sm font-medium text-[#0a0a0a] hover:bg-black/5 transition-colors"
            >
              {label}
              {dropdown && <ChevronDown className="size-4" />}
            </button>
          ))}

          {/* Split "Try Claude" */}
          <div className="flex items-center bg-white border border-[#e5e5e5] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.1)] ml-1">
            <button className="flex items-center justify-center h-9 px-4 border-r border-[#e5e5e5] text-sm font-medium text-[#0a0a0a] hover:bg-black/5 transition-colors rounded-l-lg">
              Try Claude
            </button>
            <button className="flex items-center justify-center size-9 hover:bg-black/5 transition-colors rounded-r-lg">
              <ChevronDown className="size-4" />
            </button>
          </div>
        </div>

        {/* Mobile CTA */}
        <button className="lg:hidden bg-white border border-[#e5e5e5] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.1)] h-9 px-4 text-sm font-medium text-[#0a0a0a]">
          Try Claude
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-0 pt-12 md:pt-24 lg:pt-40 pb-8 md:pb-10 lg:pb-14 px-4 md:px-8 lg:px-20">
        <div className="flex flex-col">
          <p className="text-4xl md:text-5xl lg:text-7xl font-medium leading-tight lg:leading-[72px]">
            AI research and
          </p>
          <p className="text-4xl md:text-5xl lg:text-7xl font-medium leading-tight lg:leading-[72px]">
            products that put
          </p>
          <p className="text-4xl md:text-5xl lg:text-7xl font-medium leading-tight lg:leading-[72px]">
            safety at the frontier
          </p>
        </div>
        <div className="flex flex-col shrink-0">
          <p className="text-base md:text-lg lg:text-2xl font-normal leading-7 lg:leading-8">
            AI will have a vast impact on the world.
          </p>
          <p className="text-base md:text-lg lg:text-2xl font-normal leading-7 lg:leading-8">
            Anthropic is a public benefit corporation
          </p>
          <p className="text-base md:text-lg lg:text-2xl font-normal leading-7 lg:leading-8">
            dedicated to securing its benefits and
          </p>
          <p className="text-base md:text-lg lg:text-2xl font-normal leading-7 lg:leading-8">
            mitigating its risks.
          </p>
        </div>
      </section>

      {/* ── Dark Banner — Project Glasswing ── */}
      <section className="bg-[#171717] flex flex-col lg:flex-row items-center px-4 md:px-8 lg:px-20 py-12 md:py-16 lg:py-16 gap-10 lg:gap-0 min-h-[500px] lg:min-h-[882px]">
        {/* Text */}
        <div className="flex-1 flex flex-col gap-6 items-center">
          <div className="flex flex-col text-[52px] md:text-7xl lg:text-[96px] font-normal leading-tight lg:leading-[96px] text-white text-center whitespace-nowrap">
            <p>Project</p>
            <p>Glasswing</p>
          </div>
          <div className="flex flex-col gap-6 items-center max-w-[480px]">
            <div className="flex flex-col text-base md:text-lg lg:text-xl font-normal leading-7 text-white text-center whitespace-nowrap">
              <p>Securing critical software</p>
              <p>for the AI era</p>
            </div>
            <button className="bg-white border border-[#e5e5e5] rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] h-9 px-4 text-sm font-medium text-[#0a0a0a] hover:bg-neutral-50 transition-colors">
              Continue reading
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Project Glasswing"
            src={GLASSWING_IMG}
            className="w-64 h-64 md:w-96 md:h-96 lg:size-[562px] object-contain"
          />
        </div>
      </section>

      {/* ── Latest Releases Cards ── */}
      <section className="flex flex-col gap-6 pt-12 md:pt-16 lg:pt-24 px-4 md:px-8 lg:px-20 w-full">
        <p className="text-xl lg:text-2xl font-normal leading-8">
          Latest releases
        </p>

        {/* 1 col → 2 col → 3 col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {releases.map((release) => (
            <div
              key={release.title}
              className="bg-[#e3dacc] rounded-2xl px-6 md:px-8 py-6 md:py-8 flex flex-col justify-between min-h-[380px] md:min-h-[420px] lg:h-[464px]"
            >
              <div className="flex flex-col gap-2">
                <p className="text-xl md:text-2xl font-normal leading-8">
                  {release.title}
                </p>
                <p className="text-base md:text-lg font-light leading-7">
                  {release.description}
                </p>
                {release.hasModelLink && (
                  <button className="flex items-center gap-2 h-9 px-0 py-2 text-sm font-medium text-[#0a0a0a]">
                    Model details
                    <MoveRight className="size-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-6 md:gap-8 mt-6">
                <div className="border-b border-[#737373]">
                  <div className="flex justify-between border-t border-[#737373] py-3 text-sm md:text-base font-normal leading-6">
                    <span>Date</span>
                    <span>{release.date}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#737373] py-3 text-sm md:text-base font-normal leading-6">
                    <span>Category</span>
                    <span>{release.category}</span>
                  </div>
                </div>
                <button className="bg-[#171717] text-[#fafafa] rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] h-9 px-4 text-sm font-medium self-start hover:bg-[#171717]/90 transition-colors">
                  {release.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission + Featured Articles ── */}
      <section className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-0 px-4 md:px-8 lg:px-20 pt-12 md:pt-16 lg:pt-24 pb-8 md:pb-10 lg:pb-14">
        <div className="flex flex-col shrink-0 text-xl md:text-2xl font-normal leading-8">
          <p>At Anthropic, we build</p>
          <p>AI to serve humanity&apos;s</p>
          <p>long-term well-being.</p>
        </div>

        <div className="flex flex-col w-full lg:w-[974px]">
          {articles.map((article, i) => (
            <div
              key={i}
              className="flex items-center justify-between border-b border-[#737373] py-4 gap-4"
            >
              <span className="text-sm md:text-base text-[#0a0a0a] leading-[22.4px]">
                {article.title}
              </span>
              <span className="text-sm md:text-base text-[#737373] leading-[22.4px] shrink-0">
                {article.category}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#171717] flex flex-col lg:flex-row items-start px-4 md:px-8 lg:px-20 py-10 md:py-14 lg:py-20 gap-10 lg:gap-0">
        {/* Brand column */}
        <div className="flex flex-col gap-6 shrink-0 lg:w-[297.52px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Anthropic"
            src={FOOTER_LOGO}
            className="h-[31.563px] w-[45.391px] object-contain"
          />
          <div className="flex flex-col gap-3">
            <p className="text-xs font-normal text-[#737373] leading-4">
              &copy; 2026 Anthropic PBC
            </p>
            <div className="flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="LinkedIn" src={SOCIAL_LINKEDIN} className="size-6" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="X" src={SOCIAL_X} className="size-6" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="YouTube" src={SOCIAL_YT} className="size-6" />
            </div>
          </div>
        </div>

        {/* Nav columns: 2-col on mobile/tablet → 4-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 flex-1 gap-8 lg:gap-0 w-full lg:w-auto">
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
      </footer>
    </div>
  );
}
