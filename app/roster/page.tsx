import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { roster } from "@/data/players";

export default function RosterPage() {
  return (
    <div className="bg-slate-950/90 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
              Roster
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              Riptide Esports Roster
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Core lineups across Valorant, Fortnite, and Call of Duty. Every player is scouted
              with data and developed with a long-term plan.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {roster.map((player) => (
            <Card key={player.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">{player.gamertag}</CardTitle>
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
                <div className="mb-2 text-xs text-slate-400">
                  Tracker:{" "}
                  <span className="font-mono text-[11px] text-cyan-300">
                    {player.tracker_username}
                  </span>
                </div>
                {player.socials && (
                  <div className="mb-3 flex flex-wrap gap-3 text-[11px] text-cyan-300">
                    {player.socials.twitter && (
                      <a
                        href={player.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Twitter
                      </a>
                    )}
                    {player.socials.twitch && (
                      <a
                        href={player.socials.twitch}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Twitch
                      </a>
                    )}
                  </div>
                )}
                <Button
                  variant="outline"
                  className="h-8 w-full text-xs"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.location.href = `/players/${encodeURIComponent(
                        player.tracker_username,
                      )}`;
                    }
                  }}
                >
                  View Profile & Stats
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

