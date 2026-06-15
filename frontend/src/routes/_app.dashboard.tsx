import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Layers,
  CheckCircle2,
  Copy,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CloudDedup" },
      {
        name: "description",
        content:
          "Live statistics, charts, and analytics for cloud data deduplication.",
      },
    ],
  }),
  component: Dashboard,
});

type RecordItem = {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
};

function Dashboard() {
  const [records, setRecords] = useState<RecordItem[]>([]);

useEffect(() => {
  fetch("http://127.0.0.1:5000/api/records")
    .then((res) => res.json())
    .then((data) => setRecords(data))
    .catch((err) => console.error("Failed to fetch records:", err));
}, []);

  const total = records.length;
  const unique = records.length;
  const duplicates = 0;
  const rate = total > 0 ? 100 : 0;

  const daily = [
    { day: "Mon", processed: total, unique: unique, duplicates: duplicates },
    { day: "Tue", processed: total, unique: unique, duplicates: duplicates },
    { day: "Wed", processed: total, unique: unique, duplicates: duplicates },
    { day: "Thu", processed: total, unique: unique, duplicates: duplicates },
    { day: "Fri", processed: total, unique: unique, duplicates: duplicates },
    { day: "Sat", processed: total, unique: unique, duplicates: duplicates },
    { day: "Sun", processed: total, unique: unique, duplicates: duplicates },
  ];

  const cards: {
    label: string;
    value: string | number;
    icon: LucideIcon;
    tint: string;
    iconColor: string;
  }[] = [
    {
      label: "Total Records",
      value: total,
      icon: Layers,
      tint: "from-blue-500/15 to-blue-500/0",
      iconColor: "text-blue-600",
    },
    {
      label: "Unique Records",
      value: unique,
      icon: CheckCircle2,
      tint: "from-emerald-500/15 to-emerald-500/0",
      iconColor: "text-emerald-600",
    },
    {
      label: "Duplicates Prevented",
      value: duplicates,
      icon: Copy,
      tint: "from-amber-500/15 to-amber-500/0",
      iconColor: "text-amber-600",
    },
    {
      label: "Validation Success",
      value: `${rate}%`,
      icon: TrendingUp,
      tint: "from-purple-500/15 to-purple-500/0",
      iconColor: "text-purple-600",
    },
  ];

  const tooltipStyle = {
    background: "var(--popover)",
    color: "var(--popover-foreground)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    fontSize: "12px",
  } as React.CSSProperties;

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="animate-slide-up">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Overview
        </p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Live view of record processing, duplicate detection, and validation
          health.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((s, i) => (
          <div
            key={s.label}
            className="group relative overflow-hidden rounded-2xl glass-strong p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant animate-slide-up"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div
              className={cn(
                "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60",
                s.tint
              )}
            />
            <div className="relative flex items-start justify-between">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {s.value}
                </p>
              </div>
              <div
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 shadow-soft",
                  s.iconColor
                )}
              >
                <s.icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6">
          <h2 className="text-base font-semibold">Daily Record Processing</h2>
          <p className="text-xs text-muted-foreground">
            Records processed this week
          </p>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="processed"
                  stroke="oklch(0.6 0.21 255)"
                  fill="oklch(0.6 0.21 255 / 0.3)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6">
          <h2 className="text-base font-semibold">
            Duplicate Detection Analytics
          </h2>
          <p className="text-xs text-muted-foreground">
            Unique vs duplicate records
          </p>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="unique" fill="oklch(0.6 0.21 255)" />
                <Bar dataKey="duplicates" fill="oklch(0.78 0.16 75)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6 lg:col-span-2">
          <h2 className="text-base font-semibold">Data Validation Trends</h2>
          <p className="text-xs text-muted-foreground">
            Validation throughput across the week
          </p>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="processed"
                  stroke="oklch(0.62 0.22 295)"
                  strokeWidth={2.5}
                />
                <Line
                  type="monotone"
                  dataKey="unique"
                  stroke="oklch(0.6 0.21 255)"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Recent Activity</h2>
          <span className="text-xs text-muted-foreground">
            Latest {Math.min(5, records.length)} of {records.length}
          </span>
        </div>

        <ul className="mt-4 space-y-2">
          {records.slice(0, 5).map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/60 p-3 text-sm shadow-soft dark:bg-white/5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-xs font-bold text-emerald-700">
                  #{r.id}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{r.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.email}
                  </p>
                </div>
              </div>
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {new Date(r.created_at).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}