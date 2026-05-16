import { Navbar } from "./sections/navbar";
import { Hero } from "./sections/hero";
import { Banner } from "./sections/banner";
import { LatestReleases } from "./sections/latest-releases";
import { Articles } from "./sections/articles";
import { Footer } from "./sections/footer";

export function AnthropicLandingPage() {
  return (
    <div className="bg-[#f0eee6] min-h-screen text-[#0a0a0a]">
      <Navbar />
      <Hero />
      <Banner />
      <LatestReleases />
      <Articles />
      <Footer />
    </div>
  );
}
