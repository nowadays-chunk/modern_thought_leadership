import { NavBar } from "@/components/layout/nav-bar";
import { FeaturedHero } from "@/components/home/featured-hero";
import { EditorPicks } from "@/components/home/editor-picks";
import { LatestInsights } from "@/components/home/latest-insights";
import { NewsletterCTA } from "@/components/home/newsletter-cta";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <NavBar />
      <main className="flex-1">
        <FeaturedHero />
        <EditorPicks />
        <LatestInsights />
        <NewsletterCTA />
      </main>
      <Footer />
    </div>
  );
}
