"use client"

import { Clock, TrendingUp, ExternalLink, Trophy, Zap, Users } from "lucide-react"

const news = [
  {
    id: 1,
    title: "Champions League Quarter-Finals Draw: What to Expect",
    excerpt: "The draw has set up some thrilling matchups as Europe's elite clubs battle for glory in the knockout stages.",
    category: "Champions League",
    time: "2 hours ago",
    featured: true,
    icon: Trophy,
  },
  {
    id: 2,
    title: "Transfer News: Summer Window Predictions",
    excerpt: "Top clubs prepare war chests for blockbuster signings this summer.",
    category: "Transfers",
    time: "4 hours ago",
    featured: false,
    icon: Zap,
  },
  {
    id: 3,
    title: "Premier League Title Race Heats Up",
    excerpt: "With 10 games remaining, the battle for the title has never been closer.",
    category: "Premier League",
    time: "5 hours ago",
    featured: false,
    icon: Trophy,
  },
  {
    id: 4,
    title: "Rising Stars: Young Talents to Watch",
    excerpt: "These teenage sensations are taking European football by storm.",
    category: "Analysis",
    time: "8 hours ago",
    featured: false,
    icon: Users,
  },
]

export function NewsSection() {
  const featuredNews = news.find((n) => n.featured)
  const otherNews = news.filter((n) => !n.featured)

  return (
    <section id="news" className="py-20 lg:py-28 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Latest Updates</p>
            <h2 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-display)] text-foreground">
              Football News
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {["All", "Premier League", "La Liga", "UCL"].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  tab === "All"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {featuredNews && (
            <a href="#" className="group block">
              <div className="relative h-80 lg:h-full rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-primary/10 via-card to-secondary/20">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                      <Trophy className="w-8 h-8 text-primary" />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold mb-4">
                      {featuredNews.category}
                    </span>
                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground group-hover:text-primary transition-colors mb-4 text-balance">
                      {featuredNews.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2 mb-4 max-w-md mx-auto">{featuredNews.excerpt}</p>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground justify-center">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredNews.time}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          )}

          <div className="space-y-4">
            {otherNews.map((article) => {
              const Icon = article.icon
              return (
                <a
                  key={article.id}
                  href="#"
                  className="group flex gap-5 p-5 rounded-xl bg-card hover:bg-secondary/30 border border-border/50 transition-colors"
                >
                  <div className="w-14 h-14 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex flex-col justify-center space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-primary">{article.category}</span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {article.time}
                      </span>
                    </div>
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{article.excerpt}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">Trending Topics</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {["#UCL", "#PremierLeague", "#ElClasico", "#TransferNews", "#Mbappe", "#Haaland"].map((tag) => (
              <a
                key={tag}
                href="#"
                className="px-4 py-2 rounded-full bg-secondary/50 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
