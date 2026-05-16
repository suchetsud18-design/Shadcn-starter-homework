import { Container } from "../components/container";

export function Banner() {
  return (
    <section className="bg-[#171717]">
      <Container className="flex flex-col lg:flex-row items-center py-12 md:py-16 lg:py-16 gap-10 lg:gap-0 min-h-[500px] lg:min-h-[882px]">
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

        <div className="flex-1 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Project Glasswing"
            src="/glasswing.png"
            className="w-64 h-64 md:w-96 md:h-96 lg:size-[562px] object-contain"
          />
        </div>
      </Container>
    </section>
  );
}
