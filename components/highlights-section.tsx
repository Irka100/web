"use client";

import { useState } from "react";
import { Play, Clock, Eye } from "lucide-react";

const highlights = [
  {
    id: 1,
    title: "Real Madrid vs Barcelona | El Clasico Highlights",
    teams: { home: "Real Madrid", away: "Barcelona" },
    score: "3 - 2",
    competition: "La Liga",
    duration: "12:45",
    views: "2.1M",
    videoId: "9V2guLT3S14",
    thumbnail:
      "https://tse2.mm.bing.net/th/id/OIP.E6c6pYkOnjeRH9nbXsGFaAHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    date: "3 monts ago",
  },
  {
    id: 2,
    title: "Man City vs Arsenal | Premier League Highli   ghts",
    teams: { home: "Man City", away: "Arsenal" },
    score: "2 - 1",
    competition: "Premier League",
    duration: "10:32",
    views: "1.8M",
    videoId: "fmzgXI3m0Vc",
    thumbnail:
      "https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/10/man-city-vs-arsenal.jpg",
    date: "12 days ago",
  },
  {
    id: 3,
    title: "Bayern Munich vs Dortmund | Der Klassiker",
    teams: { home: "Bayern", away: "Dortmund" },
    score: "1 - 1",
    competition: "Bundesliga",
    duration: "11:15",
    views: "1.5M",
    videoId: "ZDbZ9xssHCI",
    thumbnail:
      "https://www.india.com/wp-content/uploads/2016/11/BVB_Bayern.jpg",
    date: " 2 monts ago",
  },
  {
    id: 4,
    title: "AC Milan vs Inter Milan | Derby della Madonnina",
    teams: { home: "Inter", away: "AC Milan" },
    score: "2 - 1",
    competition: "Serie A",
    duration: "13:20",
    views: "1.2M",
    videoId: "7YyOTvPR950",
    thumbnail:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/b6ff0824-6ddd-4503-b5be-3dbc0b60c40f/dfkqrl8-57c8edc0-5287-4136-8c35-750f498a56ee.jpg/v1/fill/w_560,h_350,q_70,strp/inter_milan_by_fcinternazionale_dfkqrl8-350t.jpg ",
    date: "1 monts ago",
  },
  {
    id: 5,
    title: "Chelsea vs Liverpool | Top of the Table Clash",
    teams: { home: "Liverpool", away: "Chelsea" },
    score: "2 - 0",
    competition: "Premier League",
    duration: "9:45",
    views: "980K",
    videoId: "A_k3nXtMw-8",
    thumbnail:
      "https://cdn.mos.cms.futurecdn.net/r8fiCh9ByKEu8MuMKzGPVX-1200-80.jpg",
    date: "1 years ago",
  },
  {
    id: 6,
    title: "PSG vs Marseille | Le Classique Highlights",
    teams: { home: "PSG", away: "Marseille" },
    score: "3 - 0",
    competition: "Ligue 1",
    duration: "10:55",
    views: "890K",
    videoId: "Pb5ZQSM62Sw",
    thumbnail:
      "https://cdn.mos.cms.futurecdn.net/CA4ZSavsnDXFigFUQmvCzJ-1200-80.jpg",
    date: "3 monts ago",
  },
];

export function HighlightsSection() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  return (
    <section id="highlights" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">
              Match Replays
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-display)] text-foreground">
              Match Highlights
            </h2>
          </div>
          <a
            href="#"
            className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
          >
            View All Highlights
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((video) => (
            <div
              key={video.id}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                {playingId === video.id ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
                    title={video.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center">
                      <img src={video.thumbnail} alt="" />
                      <div className="text-center"></div>
                    </div>
                    <button
                      onClick={() => setPlayingId(video.id)}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                        <Play className="h-8 w-8 text-primary-foreground fill-current ml-1" />
                      </div>
                    </button>
                    <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/80 text-white text-xs font-medium">
                      {video.duration}
                    </div>
                  </>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {video.competition}
                  </span>
                </div>

                <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {video.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {video.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
