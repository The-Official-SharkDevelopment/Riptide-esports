import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getValorantStats, getFortniteStats, getCODStats } from "@/lib/trackerAPI";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export const dynamic = "force-dynamic";

interface PlayerStatsPageProps {
  params: { username: string };
  searchParams?: { game?: string };
}

async function getStats(username: string, game: string | undefined) {
  const gameKey = (game || "valorant").toLowerCase();

  switch (gameKey) {
    case "valorant":
      return { game: "Valorant", raw: await getValorantStats(username) };
    case "fortnite":
      return { game: "Fortnite", raw: await getFortniteStats(username) };
    case "cod":
    case "callofduty":
      return { game: "Call of Duty", raw: await getCODStats(username) };
    default:
      return { game: "Valorant", raw: await getValorantStats(username) };
  }
}

export default async function PlayerStatsPage({ params, searchParams }: PlayerStatsPageProps) {
  const username = decodeURIComponent(params.username);
  const game = searchParams?.game;

  const { game: resolvedGame, raw } = await getStats(username, game);

  if (!raw) {
    // Tracker API key or data missing; render a graceful fallback.
    return (
      <div className="bg-slate-950/90 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            {username} • {resolvedGame}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Live stats from Tracker Network are not available right now. Ensure the{" "}
            <code className="font-mono text-xs">TRACKER_API_KEY</code> environment variable is
            configured in Vercel.
          </p>
        </div>
      </div>
    );
  }

  const segments = (raw as any).data?.segments ?? [];
  const overview = segments.find((s: any) => s.type === "overview") ?? segments[0];
  if (!overview) {
    notFound();
  }

  const stats = overview.stats || {};

  const kd = stats.kd?.value ?? stats.kdRatio?.value ?? null;
  const winRate = stats.winRate?.value ?? stats.win_percentage?.value ?? null;
  const matches =
    stats.matches?.value ?? stats.matchesPlayed?.value ?? stats.gamesPlayed?.value ?? null;
  const wins = stats.wins?.value ?? null;

  const chartData = [
    { name: "K/D", value: kd ?? 0 },
    { name: "Win %", value: winRate ?? 0 },
    { name: "Matches", value: matches ?? 0 },
    { name: "Wins", value: wins ?? 0 },
  ];

  return (
    <div className="bg-slate-950/90 py-12">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
              Player Stats
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              {username}
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Live performance overview powered by Tracker Network for {resolvedGame}.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>K/D Ratio</CardTitle>
              <CardDescription>Average kills per death.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-cyan-300">
                {kd !== null ? kd.toFixed(2) : "—"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Win Rate</CardTitle>
              <CardDescription>Overall win percentage.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-emerald-300">
                {winRate !== null ? `${winRate.toFixed(1)}%` : "—"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Matches Played</CardTitle>
              <CardDescription>Total tracked matches.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-indigo-300">
                {matches !== null ? matches : "—"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-[2fr,1.2fr]">
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Relative comparison of key metrics.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#020617",
                        borderColor: "#1e293b",
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="value" fill="#22d3ee" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Matches</CardTitle>
              <CardDescription>Surface-level look at your latest games.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-400">
                For a full recent match history with rounds and VODs, connect this page directly to
                the specific Tracker endpoint for {resolvedGame}. This scaffold is ready to map that
                JSON structure into a detailed timeline or table.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

