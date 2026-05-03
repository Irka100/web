"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import { ClubLogo } from "./club-logos"

const leagueData = {
  premier: {
    name: "Premier League",
    teams: [
      { pos: 1, name: "Man City", played: 28, won: 21, drawn: 4, lost: 3, gd: 48, points: 67, form: ["W", "W", "D", "W", "W"] },
      { pos: 2, name: "Arsenal", played: 28, won: 20, drawn: 5, lost: 3, gd: 42, points: 65, form: ["W", "W", "W", "L", "W"] },
      { pos: 3, name: "Liverpool", played: 28, won: 19, drawn: 6, lost: 3, gd: 38, points: 63, form: ["D", "W", "W", "W", "W"] },
      { pos: 4, name: "Aston Villa", played: 28, won: 17, drawn: 5, lost: 6, gd: 22, points: 56, form: ["L", "W", "W", "D", "W"] },
      { pos: 5, name: "Tottenham", played: 28, won: 16, drawn: 5, lost: 7, gd: 18, points: 53, form: ["W", "L", "W", "W", "D"] },
    ],
  },
  laliga: {
    name: "La Liga",
    teams: [
      { pos: 1, name: "Real Madrid", played: 28, won: 22, drawn: 4, lost: 2, gd: 45, points: 70, form: ["W", "W", "W", "W", "D"] },
      { pos: 2, name: "Barcelona", played: 28, won: 19, drawn: 6, lost: 3, gd: 40, points: 63, form: ["W", "D", "W", "W", "W"] },
      { pos: 3, name: "Atletico", played: 28, won: 18, drawn: 5, lost: 5, gd: 28, points: 59, form: ["L", "W", "W", "W", "W"] },
      { pos: 4, name: "Sevilla", played: 28, won: 16, drawn: 7, lost: 5, gd: 22, points: 55, form: ["D", "W", "D", "W", "W"] },
      { pos: 5, name: "Valencia", played: 28, won: 14, drawn: 9, lost: 5, gd: 15, points: 51, form: ["W", "D", "W", "D", "W"] },
    ],
  },
  bundesliga: {
    name: "Bundesliga",
    teams: [
      { pos: 1, name: "Leverkusen", played: 26, won: 22, drawn: 4, lost: 0, gd: 52, points: 70, form: ["W", "W", "W", "D", "W"] },
      { pos: 2, name: "Bayern", played: 26, won: 17, drawn: 4, lost: 5, gd: 40, points: 55, form: ["W", "L", "W", "W", "W"] },
      { pos: 3, name: "Dortmund", played: 26, won: 17, drawn: 3, lost: 6, gd: 32, points: 54, form: ["W", "W", "L", "W", "W"] },
      { pos: 4, name: "Leipzig", played: 26, won: 14, drawn: 6, lost: 6, gd: 22, points: 48, form: ["D", "W", "W", "D", "W"] },
      { pos: 5, name: "Frankfurt", played: 26, won: 14, drawn: 4, lost: 8, gd: 18, points: 46, form: ["W", "W", "L", "W", "D"] },
    ],
  },
  seriea: {
    name: "Serie A",
    teams: [
      { pos: 1, name: "Inter", played: 27, won: 21, drawn: 4, lost: 2, gd: 45, points: 67, form: ["W", "W", "W", "W", "W"] },
      { pos: 2, name: "Juventus", played: 27, won: 16, drawn: 8, lost: 3, gd: 28, points: 56, form: ["D", "W", "D", "W", "W"] },
      { pos: 3, name: "AC Milan", played: 27, won: 15, drawn: 6, lost: 6, gd: 18, points: 51, form: ["W", "L", "W", "W", "D"] },
      { pos: 4, name: "Napoli", played: 27, won: 15, drawn: 4, lost: 8, gd: 22, points: 49, form: ["L", "W", "W", "W", "W"] },
      { pos: 5, name: "Roma", played: 27, won: 14, drawn: 5, lost: 8, gd: 14, points: 47, form: ["W", "W", "D", "L", "W"] },
    ],
  },
}

export function LeaguesSection() {
  const [activeLeague, setActiveLeague] = useState<keyof typeof leagueData>("premier")
  const currentLeague = leagueData[activeLeague]

  return (
    <section id="leagues" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">League Tables</p>
            <h2 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-display)] text-foreground">
              Current Standings
            </h2>
          </div>
        </div>

        {/* League Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {Object.entries(leagueData).map(([key, league]) => (
            <button
              key={key}
              onClick={() => setActiveLeague(key as keyof typeof leagueData)}
              className={`flex-shrink-0 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                activeLeague === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {league.name}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-secondary/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Team</div>
            <div className="col-span-1 text-center hidden sm:block">P</div>
            <div className="col-span-1 text-center hidden sm:block">W</div>
            <div className="col-span-1 text-center hidden sm:block">D</div>
            <div className="col-span-1 text-center hidden sm:block">L</div>
            <div className="col-span-1 text-center">GD</div>
            <div className="col-span-1 text-center">Pts</div>
            <div className="col-span-1 text-center hidden md:block">Form</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-border/50">
            {currentLeague.teams.map((team) => (
              <div
                key={team.name}
                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-secondary/20 transition-colors"
              >
                <div className="col-span-1">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold ${
                      team.pos <= 4
                        ? "bg-primary/15 text-primary"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {team.pos}
                  </span>
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <ClubLogo name={team.name} size={32} />
                  <span className="font-medium text-foreground truncate">{team.name}</span>
                </div>
                <div className="col-span-1 text-center text-sm text-muted-foreground hidden sm:block">{team.played}</div>
                <div className="col-span-1 text-center text-sm text-foreground font-medium hidden sm:block">{team.won}</div>
                <div className="col-span-1 text-center text-sm text-muted-foreground hidden sm:block">{team.drawn}</div>
                <div className="col-span-1 text-center text-sm text-muted-foreground hidden sm:block">{team.lost}</div>
                <div className="col-span-1 text-center text-sm text-foreground font-medium">
                  {team.gd > 0 ? `+${team.gd}` : team.gd}
                </div>
                <div className="col-span-1 text-center">
                  <span className="font-bold text-foreground">{team.points}</span>
                </div>
                <div className="col-span-1 hidden md:block">
                  <div className="flex gap-0.5 justify-center">
                    {team.form.slice(0, 5).map((result, idx) => (
                      <span
                        key={idx}
                        className={`w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center ${
                          result === "W"
                            ? "bg-green-500/20 text-green-400"
                            : result === "D"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {result}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-6 mt-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span>Champions League</span>
          </div>
          <div className="flex items-center gap-2">
            <ChevronUp className="h-4 w-4 text-green-400" />
            <span>Promotion</span>
          </div>
          <div className="flex items-center gap-2">
            <ChevronDown className="h-4 w-4 text-red-400" />
            <span>Relegation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
