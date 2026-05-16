import { ChevronDown } from "lucide-react";
import { Container } from "../components/container";

const navItems = [
  { label: "Research", dropdown: false },
  { label: "Economic Futures", dropdown: false },
  { label: "Commitments", dropdown: true },
  { label: "Learn", dropdown: true },
  { label: "News", dropdown: false },
] as const;

export function Navbar() {
  return (
    <Container>
      <nav className="flex items-center justify-between h-[68px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anthropic-logo.png"
          alt="Anthropic"
          width={143}
          height={16}
          className="h-[16px] w-[143px] object-contain object-left"
        />

        <div className="hidden lg:flex items-center gap-1 px-4 py-4">
          {navItems.map(({ label, dropdown }) => (
            <button
              key={label}
              className="flex items-center gap-2 h-9 px-4 py-2 rounded-lg text-sm font-medium text-[#0a0a0a] hover:bg-black/5 transition-colors"
            >
              {label}
              {dropdown && <ChevronDown className="size-4" />}
            </button>
          ))}

          <div className="flex items-center bg-white border border-[#e5e5e5] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.1)] ml-1">
            <button className="flex items-center justify-center h-9 px-4 border-r border-[#e5e5e5] text-sm font-medium text-[#0a0a0a] hover:bg-black/5 transition-colors rounded-l-lg">
              Try Claude
            </button>
            <button className="flex items-center justify-center size-9 hover:bg-black/5 transition-colors rounded-r-lg">
              <ChevronDown className="size-4" />
            </button>
          </div>
        </div>

        <button className="lg:hidden bg-white border border-[#e5e5e5] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.1)] h-9 px-4 text-sm font-medium text-[#0a0a0a]">
          Try Claude
        </button>
      </nav>
    </Container>
  );
}
