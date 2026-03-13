"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";

interface DiscordStats {
  approximate_member_count?: number;
}

export function DiscordSection() {
  const [stats, setStats] = useState<DiscordStats | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        const res = await fetch("/api/discord/info");
        if (!res.ok) return;
        const data = (await res.json()) as DiscordStats;
        setStats(data);
      } catch {
        // ignore, widget fallback is fine
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const inviteUrl = process.env.NEXT_PUBLIC_DISCORD_INVITE || "#";
  const serverId = process.env.NEXT_PUBLIC_DISCORD_SERVER_ID;

  return (
    <section id="discord" className="relative py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
              Community
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              Join the Riptide Discord
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Scrims, tournaments, VOD reviews, and a tight-knit community of competitors grinding
              every day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              as-child={false}
              variant="primary"
              className="px-6"
              onClick={() => {
                if (inviteUrl !== "#") {
                  window.open(inviteUrl, "_blank");
                }
              }}
            >
              Join Discord
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-[2fr,1.4fr]">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-300">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle>Live Discord Widget</CardTitle>
                  <CardDescription>
                    See who&apos;s online and jump into voice in a single click.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {serverId ? (
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80">
                  <iframe
                    title="Riptide Esports Discord"
                    src={`https://discord.com/widget?id=${serverId}&theme=dark`}
                    width="100%"
                    height="320"
                    allowTransparency
                    sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                  />
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Configure <code className="font-mono text-xs">NEXT_PUBLIC_DISCORD_SERVER_ID</code>{" "}
                  to show the live Discord server widget.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Server Insights</CardTitle>
              <CardDescription>Pulse of the community in real time.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Members</span>
                  <span className="font-semibold text-slate-50">
                    {loading ? "—" : stats?.approximate_member_count ?? "—"}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  To enable live member counts, add a backend integration with the Discord API and
                  configure server-side credentials. The widget and invite button work out of the
                  box once environment variables are set.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

