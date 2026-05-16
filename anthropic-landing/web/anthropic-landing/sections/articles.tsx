import { Container } from "../components/container";

const articles = [
  { title: "Core views on AI safety", category: "Announcements" },
  { title: "Anthropic's Responsible Scaling Policy", category: "Alignment Science" },
  { title: "Anthropic Academy: Build and Learn with Claude", category: "Education" },
  { title: "Anthropic's Economic Index", category: "Economic Research" },
  { title: "Claude's Constitution", category: "Announcements" },
];

export function Articles() {
  return (
    <Container className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-0 pt-12 md:pt-16 lg:pt-24 pb-8 md:pb-10 lg:pb-14">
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
    </Container>
  );
}
