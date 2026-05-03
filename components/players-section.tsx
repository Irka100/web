"use client"

import { useState } from "react"
import { Trophy, Target, Footprints, MapPin, Calendar, Ruler, Weight, Flag, ChevronRight } from "lucide-react"
import { ClubLogo } from "./club-logos"

const players = [
  {
    name: "Erling Haaland",
    team: "Manchester City",
    teamShort: "Man City",
    league: "Premier League",
    country: "England",
    position: "Striker",
    nationality: "Norway",
    nationalityFlag: "🇳🇴",
    number: 9,
    age: 24,
    height: "194 cm",
    weight: "88 kg",
    marketValue: "€180M",
    stats: { goals: 28, assists: 5, matches: 26 },
    bio: "One of the most prolific strikers in world football, known for his incredible pace, physicality and clinical finishing.",
  },
  {
    name: "Jude Bellingham",
    team: "Real Madrid",
    teamShort: "Real Madrid",
    league: "La Liga",
    country: "Spain",
    position: "Midfielder",
    nationality: "England",
    nationalityFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    number: 5,
    age: 21,
    height: "186 cm",
    weight: "75 kg",
    marketValue: "€180M",
    stats: { goals: 19, assists: 8, matches: 30 },
    bio: "A complete midfielder combining technical excellence with physical presence. Took La Liga by storm in his debut season.",
  },
  {
    name: "Kylian Mbappe",
    team: "Real Madrid",
    teamShort: "Real Madrid",
    league: "La Liga",
    country: "Spain",
    position: "Forward",
    nationality: "France",
    nationalityFlag: "🇫🇷",
    number: 7,
    age: 25,
    height: "178 cm",
    weight: "73 kg",
    marketValue: "€200M",
    stats: { goals: 24, assists: 10, matches: 28 },
    bio: "World Cup winner and one of the fastest players in football. A generational talent with extraordinary skill and speed.",
  },
  {
    name: "Vinicius Jr",
    team: "Real Madrid",
    teamShort: "Real Madrid",
    league: "La Liga",
    country: "Spain",
    position: "Winger",
    nationality: "Brazil",
    nationalityFlag: "🇧🇷",
    number: 7,
    age: 24,
    height: "176 cm",
    weight: "73 kg",
    marketValue: "€150M",
    stats: { goals: 15, assists: 12, matches: 29 },
    bio: "Brazilian superstar known for his electrifying dribbling skills and match-winning performances in big games.",
  },
  {
    name: "Rodri",
    team: "Manchester City",
    teamShort: "Man City",
    league: "Premier League",
    country: "England",
    position: "Midfielder",
    nationality: "Spain",
    nationalityFlag: "🇪🇸",
    number: 16,
    age: 28,
    height: "191 cm",
    weight: "82 kg",
    marketValue: "€130M",
    stats: { goals: 8, assists: 12, matches: 32 },
    bio: "Ballon d'Or winner and the heartbeat of Manchester City. A masterful defensive midfielder with exceptional passing.",
  },
  {
    name: "Mohamed Salah",
    team: "Liverpool",
    teamShort: "Liverpool",
    league: "Premier League",
    country: "England",
    position: "Forward",
    nationality: "Egypt",
    nationalityFlag: "🇪🇬",
    number: 11,
    age: 32,
    height: "175 cm",
    weight: "71 kg",
    marketValue: "€70M",
    stats: { goals: 22, assists: 14, matches: 30 },
    bio: "Liverpool legend and one of the greatest Premier League players. Deadly finisher with incredible consistency.",
  },
]

export function PlayersSection() {
  const [selectedPlayer, setSelectedPlayer] = useState<typeof players[0] | null>(null)

  return (
    <section id="players" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Top Performers</p>
            <h2 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-display)] text-foreground">
              Star Players
            </h2>
          </div>
          <a href="#" className="text-primary hover:text-primary/80 text-sm font-medium transition-colors flex items-center gap-1">
            View All Players <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Players Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <button
              key={player.name}
              onClick={() => setSelectedPlayer(player)}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 text-left"
            >
              {/* Player Header with Club Colors */}
              <div className="relative h-32 bg-gradient-to-br from-primary/20 via-secondary to-card flex items-center justify-center">
                <div className="absolute top-4 left-4">
                  <ClubLogo name={player.teamShort} size={48} />
                </div>
                <span className="text-6xl font-bold text-foreground/10">{player.number}</span>
                <div className="absolute top-4 right-4 text-3xl">{player.nationalityFlag}</div>
              </div>

              {/* Player Info */}
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {player.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground">{player.team}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-primary">{player.league}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full bg-secondary text-xs font-medium text-foreground">
                    {player.position}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {player.country}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <Target className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-lg font-bold text-foreground">{player.stats.goals}</p>
                    <p className="text-xs text-muted-foreground">Goals</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <Footprints className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-lg font-bold text-foreground">{player.stats.assists}</p>
                    <p className="text-xs text-muted-foreground">Assists</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <Trophy className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-lg font-bold text-foreground">{player.stats.matches}</p>
                    <p className="text-xs text-muted-foreground">Games</p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Player Detail Modal */}
        {selectedPlayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="relative h-40 bg-gradient-to-br from-primary/30 via-secondary to-card">
                <button
                  onClick={() => setSelectedPlayer(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-6 flex items-end gap-4">
                  <ClubLogo name={selectedPlayer.teamShort} size={64} />
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{selectedPlayer.name}</h3>
                    <p className="text-muted-foreground">{selectedPlayer.team}</p>
                  </div>
                </div>
                <div className="absolute bottom-4 right-6 text-5xl">{selectedPlayer.nationalityFlag}</div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Bio */}
                <p className="text-muted-foreground leading-relaxed">{selectedPlayer.bio}</p>

                {/* Player Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <Flag className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Nationality</p>
                    <p className="font-semibold text-foreground">{selectedPlayer.nationality}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <Calendar className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Age</p>
                    <p className="font-semibold text-foreground">{selectedPlayer.age} years</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <Ruler className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Height</p>
                    <p className="font-semibold text-foreground">{selectedPlayer.height}</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <Weight className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="font-semibold text-foreground">{selectedPlayer.weight}</p>
                  </div>
                </div>

                {/* Season Stats */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Season Statistics</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/20">
                      <p className="text-3xl font-bold text-primary">{selectedPlayer.stats.goals}</p>
                      <p className="text-sm text-muted-foreground">Goals</p>
                    </div>
                    <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/20">
                      <p className="text-3xl font-bold text-primary">{selectedPlayer.stats.assists}</p>
                      <p className="text-sm text-muted-foreground">Assists</p>
                    </div>
                    <div className="bg-primary/10 rounded-xl p-4 text-center border border-primary/20">
                      <p className="text-3xl font-bold text-primary">{selectedPlayer.stats.matches}</p>
                      <p className="text-sm text-muted-foreground">Matches</p>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Market Value</p>
                    <p className="text-xl font-bold text-primary">{selectedPlayer.marketValue}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Plays in</p>
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      {selectedPlayer.country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
