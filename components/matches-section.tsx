"use client"

import { useState } from "react"
import { Calendar, Clock } from "lucide-react"
import { ClubLogo } from "./club-logos"

const leagues = [
  { id: "premier", name: "Premier League", country: "England" },
  { id: "laliga", name: "La Liga", country: "Spain" },
  { id: "bundesliga", name: "Bundesliga", country: "Germany" },
  { id: "seriea", name: "Serie A", country: "Italy" },
]

const matches = {
  premier: [
    { home: "Liverpool", away: "Chelsea", homeScore: 2, awayScore: 0, time: "FT", date: "Today" },
    { home: "Man United", away: "Tottenham", homeScore: null, awayScore: null, time: "20:00", date: "Today" },
    { home: "Newcastle", away: "Brighton", homeScore: null, awayScore: null, time: "15:00", date: "Tomorrow" },
    { home: "Man City", away: "Arsenal", homeScore: null, awayScore: null, time: "17:30", date: "Tomorrow" },
  ],
  laliga: [
    { home: "Real Madrid", away: "Barcelona", homeScore: 3, awayScore: 2, time: "FT", date: "Today" },
    { home: "Atletico", away: "Sevilla", homeScore: null, awayScore: null, time: "21:00", date: "Today" },
    { home: "Valencia", away: "Villarreal", homeScore: null, awayScore: null, time: "18:00", date: "Tomorrow" },
  ],
  bundesliga: [
    { home: "Bayern", away: "Dortmund", homeScore: 1, awayScore: 1, time: "FT", date: "Today" },
    { home: "Leipzig", away: "Leverkusen", homeScore: null, awayScore: null, time: "18:30", date: "Today" },
    { home: "Frankfurt", away: "Wolfsburg", homeScore: null, awayScore: null, time: "15:30", date: "Tomorrow" },
  ],
  seriea: [
    { home: "Inter", away: "AC Milan", homeScore: 2, awayScore: 1, time: "FT", date: "Today" },
    { home: "Juventus", away: "Napoli", homeScore: null, awayScore: null, time: "20:45", date: "Today" },
    { home: "Roma", away: "Lazio", homeScore: null, awayScore: null, time: "18:00", date: "Tomorrow" },
  ],
}

export function MatchesSection() {
  const [activeLeague, setActiveLeague] = useState("premier")

  return (
    <section id="matches" className="py-20 lg:py-28 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Live & Upcoming</p>
            <h2 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-display)] text-foreground">
              Match Schedule
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Week 28 of 38</span>
          </div>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {leagues.map((league) => (
            <button
              key={league.id}
              onClick={() => setActiveLeague(league.id)}
              className={`flex-shrink-0 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                activeLeague === league.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              <span className="block">{league.name}</span>
              <span className="block text-xs opacity-70">{league.country}</span>
            </button>
          ))}
        </div>

        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="divide-y divide-border/50">
            {matches[activeLeague as keyof typeof matches].map((match, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-5 hover:bg-secondary/20 transition-colors"
              >
                <div className="flex-1 flex items-center justify-end gap-3">
                  <span className="text-sm font-semibold text-foreground text-right hidden sm:block">{match.home}</span>
                  <ClubLogo name={match.home} size={44} />
                </div>

                <div className="px-6 text-center min-w-[100px]">
                  {match.homeScore !== null ? (
                    <div>
                      <p className="text-2xl font-bold font-[family-name:var(--font-display)] text-foreground">
                        {match.homeScore} - {match.awayScore}
                      </p>
                      <span className="text-xs font-semibold text-primary">{match.time}</span>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xl font-bold text-foreground">{match.time}</p>
                      <span className="text-xs text-muted-foreground">{match.date}</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 flex items-center gap-3">
                  <ClubLogo name={match.away} size={44} />
                  <span className="text-sm font-semibold text-foreground hidden sm:block">{match.away}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
          >
            <Clock className="h-4 w-4" />
            View Full Schedule
          </a>
        </div>
      </div>
    </section>
  )
}
