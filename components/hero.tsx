"use client"

import { Button } from "@/components/ui/button"
import { Play, TrendingUp } from "lucide-react"
import { ClubLogo } from "./club-logos"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-background to-background" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-chart-2/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-28 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-primary">Live Matches Now</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-display)] text-foreground leading-[1.1] text-balance">
              Your Gateway to
              <span className="text-primary block mt-1"> World Football</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Get the latest news, live scores, transfer updates, and in-depth analysis from the biggest leagues in world football.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-12 px-6">
                <Play className="h-5 w-5" />
                Watch Live
              </Button>
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary gap-2 h-12 px-6">
                <TrendingUp className="h-5 w-5" />
                View Standings
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
              <div>
                <p className="text-3xl font-bold font-[family-name:var(--font-display)] text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Leagues</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-[family-name:var(--font-display)] text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Daily Updates</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-[family-name:var(--font-display)] text-primary">2M+</p>
                <p className="text-sm text-muted-foreground">Users</p>
              </div>
            </div>
          </div>

          {/* Featured Match Card */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-chart-2/20 to-primary/20 rounded-2xl blur-xl opacity-50" />
              <div className="relative bg-card/90 backdrop-blur-xl rounded-2xl border border-border/50 p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">Featured Match</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-destructive/15 text-destructive text-xs font-semibold">
                    <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl p-3 flex items-center justify-center">
                      <ClubLogo name="Real Madrid" size={56} />
                    </div>
                    <p className="text-sm font-semibold text-foreground">Real Madrid</p>
                    <p className="text-xs text-muted-foreground">Spain</p>
                  </div>

                  <div className="text-center px-8">
                    <p className="text-5xl font-bold font-[family-name:var(--font-display)] text-foreground tracking-tight">2 - 1</p>
                    <p className="text-sm text-primary font-medium mt-3">67&apos;</p>
                    <p className="text-xs text-muted-foreground mt-1">Champions League</p>
                  </div>

                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 mx-auto bg-white/5 rounded-2xl p-3 flex items-center justify-center">
                      <ClubLogo name="Bayern" size={56} />
                    </div>
                    <p className="text-sm font-semibold text-foreground">Bayern Munich</p>
                    <p className="text-xs text-muted-foreground">Germany</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">Santiago Bernabeu</p>
                  <p className="text-xs text-muted-foreground">81,044 fans</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
