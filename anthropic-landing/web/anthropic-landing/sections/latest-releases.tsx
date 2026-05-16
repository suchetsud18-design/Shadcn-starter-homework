import { MoveRight } from "lucide-react";
import { Container } from "../components/container";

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

export function LatestReleases() {
  return (
    <Container className="flex flex-col gap-6 pt-12 md:pt-16 lg:pt-24">
      <p className="text-xl lg:text-2xl font-normal leading-8">
        Latest releases
      </p>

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
    </Container>
  );
}
