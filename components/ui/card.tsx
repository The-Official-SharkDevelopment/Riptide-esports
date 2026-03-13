import { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="glass-card rounded-2xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-xl shadow-cyan-500/5">
      {children}
    </div>
  );
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex items-center justify-between gap-2">{children}</div>;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-sm font-semibold tracking-wide text-slate-100">{children}</h3>;
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <p className="text-xs text-slate-400">{children}</p>;
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="space-y-3 text-sm text-slate-200">{children}</div>;
}

