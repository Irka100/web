import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { NewsSection } from "@/components/news-section"
import { MatchesSection } from "@/components/matches-section"
import { PlayersSection } from "@/components/players-section"
import { HighlightsSection } from "@/components/highlights-section"
import { LeaguesSection } from "@/components/leagues-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NewsSection />
        <MatchesSection />
        <PlayersSection />
        <HighlightsSection />
        <LeaguesSection />
      </main>
      <Footer />
    </>
  )
}
