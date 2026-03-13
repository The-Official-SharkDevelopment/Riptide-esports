import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/api/auth/signin");
  }

  return (
    <div className="bg-slate-950/90 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
              Admin
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              Riptide Admin Dashboard
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Manage rosters, applications, and tournaments from a single control panel. This
              dashboard is wired for Supabase-backed CRUD with secure NextAuth gating.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Total Players</CardTitle>
              <CardDescription>Across all active titles.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-cyan-300">—</p>
              <p className="mt-1 text-xs text-slate-400">
                Connect to the <code className="font-mono text-[10px]">Players</code> table in
                Supabase to show a live count here.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-indigo-300">—</p>
              <p className="mt-1 text-xs text-slate-400">
                Map this to the <code className="font-mono text-[10px]">Applications</code> table
                using Supabase queries.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Active Tournaments</CardTitle>
              <CardDescription>Teams currently registered.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-emerald-300">—</p>
              <p className="mt-1 text-xs text-slate-400">
                Wire this up to a <code className="font-mono text-[10px]">Tournaments</code> table
                to track upcoming events.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Manage Roster</CardTitle>
              <CardDescription>Add, edit, and remove players.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-xs text-slate-300">
                Hook these controls into Supabase CRUD endpoints targeting the{" "}
                <code className="font-mono text-[10px]">Players</code> and{" "}
                <code className="font-mono text-[10px]">PlayerStats</code> tables.
              </p>
              <div className="grid gap-2 text-xs">
                <button className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-left text-slate-200 hover:border-cyan-400/70">
                  Add Player
                </button>
                <button className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-left text-slate-200 hover:border-cyan-400/70">
                  Edit Player
                </button>
                <button className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-left text-slate-200 hover:border-cyan-400/70">
                  Remove Player
                </button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Applications & Tournaments</CardTitle>
              <CardDescription>Pipeline and event control.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-xs text-slate-300">
                These panels are ready to connect to Supabase queries for the{" "}
                <code className="font-mono text-[10px]">Applications</code> table and any
                tournament schema you define.
              </p>
              <div className="grid gap-2 text-xs">
                <button className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-left text-slate-200 hover:border-cyan-400/70">
                  View Applications
                </button>
                <button className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-left text-slate-200 hover:border-cyan-400/70">
                  Manage Tournaments
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

