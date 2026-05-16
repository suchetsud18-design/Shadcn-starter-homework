import { Container } from "../components/container";

export function Hero() {
  return (
    <Container className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-0 pt-12 md:pt-24 lg:pt-40 pb-8 md:pb-10 lg:pb-14">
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
    </Container>
  );
}
