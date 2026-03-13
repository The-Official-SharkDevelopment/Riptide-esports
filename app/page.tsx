import { ArrowRight, Trophy, Users, Gamepad2, BarChart3, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DiscordSection } from "@/components/DiscordSection";
import { roster } from "@/data/players";

const featuredGames = [
  {
    name: "Valorant",
    role: "Tier 2+ Scrims / Tournaments",
    accent: "VAL",
  },
  {
    name: "Fortnite",
    role: "FNCS / Elite / Div 10 Grind",
    accent: "FN",
  },
  {
    name: "Call of Duty",
    role: "Challengers / Ranked Play",
    accent: "COD",
  },
];

export default function HomePage() {
  const rosterPreview = roster.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <section className="relative border-b border-slate-800/60 bg-gradient-to-b from-slate-950/90 via-slate-950 to-slate-950/90">
        <div className="absolute inset-0 opacity-60">
          <div className="pointer-events-none absolute -left-40 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-12 md:flex-row md:items-center md:pb-24 md:pt-16">
          <div className="max-w-xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-cyan-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
              Riptide Esports • Established 2024
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
              Dominate the{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Current
              </span>
            </h1>

            <p className="max-w-lg text-sm text-slate-300 sm:text-base">
              Riptide Esports is a high-performance esports organization competing across
              Valorant, Fortnite, and Call of Duty. Structured practice, data-backed decisions,
              and a culture built to win.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="primary"
                className="group px-6"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "#apply";
                  }
                }}
              >
                Join Team
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                variant="outline"
                className="px-6"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "/roster";
                  }
                }}
              >
                View Roster
              </Button>
              <Button
                variant="ghost"
                className="px-5"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    const el = document.getElementById("discord");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Join Discord
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 pt-4 text-xs text-slate-400">
              <div>
                <p className="font-semibold text-slate-200">Data-driven prep</p>
                <p>Tracker Network stats & VOD review baked into our workflow.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">Serious infrastructure</p>
                <p>Dedicated staff, practice schedules, and tournament support.</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="relative mx-auto max-w-md rounded-3xl border border-cyan-400/20 bg-slate-950/70 p-5 shadow-[0_0_45px_rgba(8,47,73,0.9)]">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/15 via-sky-500/10 to-indigo-500/10 blur-xl" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    Live scrim block
                  </span>
                  <span>Valorant • Fortnite • COD</span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <Card>
                    <CardHeader>
                      <CardTitle>W/L (Last 10)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-semibold text-emerald-400">7-3</span>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] text-emerald-300">
                          +12% vs avg
                        </span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Average K/D</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-semibold text-cyan-300">1.34</span>
                        <span className="text-[10px] text-slate-400">Last 90 days</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Active Titles</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-semibold text-indigo-300">3</span>
                        <span className="text-[10px] text-slate-400">Core rosters</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-4 space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/95 p-4">
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
                    <Gamepad2 className="h-3.5 w-3.5 text-cyan-300" />
                    Featured Games
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {featuredGames.map((game) => (
                      <div
                        key={game.name}
                        className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">
                          {game.accent}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-100">{game.name}</p>
                        <p className="mt-0.5 text-[10px] text-slate-500">{game.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800/70 bg-slate-950/80 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                Roster Preview
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-50">
                Elite talent across multiple titles
              </h2>
            </div>
            <Button
              variant="outline"
              className="hidden border-cyan-400/60 text-xs md:inline-flex"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.location.href = "/roster";
                }
              }}
            >
              View full roster
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {rosterPreview.map((player) => (
              <Card key={player.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{player.gamertag}</CardTitle>
                      <CardDescription>
                        {player.role} • {player.game}
                      </CardDescription>
                    </div>
                    <span className="rounded-full bg-slate-900 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.17em] text-slate-400">
                      {player.country}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-slate-400">
                    Tracker:{" "}
                    <span className="font-mono text-[11px] text-cyan-300">
                      {player.tracker_username}
                    </span>
                  </p>
                  <Button
                    variant="ghost"
                    className="mt-3 h-8 px-0 text-xs text-cyan-300"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.location.href = `/players/${encodeURIComponent(
                          player.tracker_username,
                        )}`;
                      }
                    }}
                  >
                    View player stats
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800/70 bg-slate-950 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                Achievements & News
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-50">
                Results that speak for themselves
              </h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-amber-300" />
                  <CardTitle>Recent Achievements</CardTitle>
                </div>
                <CardDescription>Highlight finishes from our core titles.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>Top 8 • Tier 2 Valorant Invitational</li>
                  <li>Finals appearance • Fortnite Elite Cup</li>
                  <li>Multiple Top 100 finishes in COD Ranked leaderboards</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-300" />
                  <CardTitle>Performance Stack</CardTitle>
                </div>
                <CardDescription>Analytics, VOD, and scrim infrastructure.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>Tracker Network data integrated into player scouting and prep.</li>
                  <li>Structured scrim blocks with data-backed review.</li>
                  <li>Role-based KPIs tracked over time for every starter.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Newspaper className="h-4 w-4 text-sky-300" />
                  <CardTitle>Latest News</CardTitle>
                </div>
                <CardDescription>What&apos;s happening at Riptide right now.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li>Applications open for Valorant flex and secondary IGL.</li>
                  <li>Looking for Fortnite duos and trios with Elite/FNCS experience.</li>
                  <li>COD Challengers project team forming for upcoming split.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800/70 bg-slate-950/90 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                Sponsors & Partners
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-50">
                Built with the right support
              </h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Performance Gear</CardTitle>
                <CardDescription>Peripherals, chairs, and PCs tuned for grind.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300">
                  Ideal for listing actual or aspirational sponsors—monitor, mouse, and
                  infrastructure brands that align with your competitive identity.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Production & Content</CardTitle>
                <CardDescription>Broadcast-ready overlays and storytelling.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300">
                  Showcase how your org activates with sponsors via broadcasts, socials, and
                  tournament content.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Open to Partnerships</CardTitle>
                <CardDescription>Ready for the right long-term fit.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-300">
                  Use this space as a professional invitation for brands or partners to connect
                  for future collaboration.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="apply"
        className="border-b border-slate-800/70 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950 py-14"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-[1.4fr,1.6fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                Applications
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-50">
                Apply to Riptide Esports
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                We&apos;re always scouting hungry talent across our core titles. Serious mindset,
                consistent grind, and a willingness to be coached are non-negotiable.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li>• Competitive history (scrims, tournaments, ranked)</li>
                <li>• VODs or clips that show your strengths and decision-making</li>
                <li>• Availability and time zone</li>
                <li>• Tracker links for your main game accounts</li>
              </ul>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Quick Application</CardTitle>
                <CardDescription>
                  This form can be wired directly into Supabase (Applications table).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-3 text-xs">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-300">
                        Name
                      </label>
                      <input
                        className="w-full rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none ring-cyan-400/70 ring-offset-0 focus:border-cyan-400/60 focus:ring-1"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-300">
                        Discord
                      </label>
                      <input
                        className="w-full rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none ring-cyan-400/70 ring-offset-0 focus:border-cyan-400/60 focus:ring-1"
                        placeholder="user#0000"
                      />
                    </div>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-300">
                        Game
                      </label>
                      <input
                        className="w-full rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none ring-cyan-400/70 ring-offset-0 focus:border-cyan-400/60 focus:ring-1"
                        placeholder="Valorant / Fortnite / COD"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-300">
                        Rank
                      </label>
                      <input
                        className="w-full rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none ring-cyan-400/70 ring-offset-0 focus:border-cyan-400/60 focus:ring-1"
                        placeholder="Immortal 2, Elite, etc."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      className="w-full resize-none rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-slate-100 outline-none ring-cyan-400/70 ring-offset-0 focus:border-cyan-400/60 focus:ring-1"
                      placeholder="Tell us about your experience, goals, and what you bring to Riptide."
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <p className="text-[10px] text-slate-500">
                      Submissions can be reviewed from the Admin dashboard once wired to Supabase.
                    </p>
                    <Button type="button" variant="primary" className="h-8 px-4 text-xs">
                      Submit Application
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <DiscordSection />
    </div>
  );
}

