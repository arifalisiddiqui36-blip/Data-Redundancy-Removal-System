import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Cloud,
  ShieldCheck,
  Database,
  ArrowRight,
  Sparkles,
  Copy,
  Mail,
  Zap,
  Lock,
  Server,
  Github,
  ChevronRight,
  Layers,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CloudDedup — Cloud Data Redundancy Removal System" },
      {
        name: "description",
        content:
          "Detect duplicates, validate records, and store only unique verified data in the cloud. Built on AWS EC2, AWS RDS, Flask and MySQL.",
      },
      { property: "og:title", content: "CloudDedup — Cloud Data Redundancy Removal System" },
      { property: "og:description", content: "Detect duplicates, validate records, and store only unique verified data in the cloud." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Copy, title: "Duplicate Detection", desc: "Hash-based matching catches redundant records before they're written." },
  { icon: ShieldCheck, title: "Data Validation", desc: "Multi-step validation safeguards data integrity end-to-end." },
  { icon: Cloud, title: "Cloud Storage", desc: "Native pipeline into AWS RDS MySQL with connection pooling." },
  { icon: Database, title: "Database Optimization", desc: "Smart indexing keeps lookups under 50ms at scale." },
  { icon: Lock, title: "Secure Processing", desc: "TLS in transit, encryption at rest, IAM-scoped access." },
  { icon: Zap, title: "Real-Time Verification", desc: "Sub-second responses powered by a Flask API on EC2." },
];

const stack = [
  { name: "AWS EC2", desc: "Application compute" },
  { name: "AWS RDS", desc: "Managed MySQL database" },
  { name: "Flask", desc: "Python API layer" },
  { name: "MySQL", desc: "Relational storage" },
  { name: "React", desc: "Frontend interface" },
  { name: "Tailwind", desc: "Design system" },
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute top-96 -left-32 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />

      {/* NAV */}
      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary shadow-glow">
            <Cloud className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">CloudDedup</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#stack" className="transition-colors hover:text-foreground">Tech Stack</a>
          <a href="#architecture" className="transition-colors hover:text-foreground">Architecture</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/dashboard">
            <Button className="rounded-full gradient-primary text-primary-foreground shadow-elegant hover:shadow-glow">
              Open App
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-4 pt-16 pb-24 text-center sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium animate-slide-up">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Real-time data deduplication on AWS
        </div>
        <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl animate-slide-up" style={{ animationDelay: "80ms" }}>
          <span className="gradient-text">Stop duplicates</span>
          <br />
          before they hit your cloud database.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: "160ms" }}>
          A production-ready validation engine that filters, verifies, and stores only unique records.
          Built for the modern cloud stack — AWS EC2, AWS RDS, Flask, MySQL.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 animate-slide-up" style={{ animationDelay: "240ms" }}>
          <Link to="/dashboard">
            <Button size="lg" className="h-12 rounded-full gradient-primary px-7 text-base font-semibold text-primary-foreground shadow-elegant hover:shadow-glow hover:brightness-110">
              Launch Dashboard
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/entry">
            <Button size="lg" variant="outline" className="h-12 rounded-full border-border/60 bg-white/60 px-7 text-base font-semibold backdrop-blur hover:bg-white/80">
              Try a Submission
            </Button>
          </Link>
        </div>

        {/* Hero illustration card */}
        <div className="mx-auto mt-16 max-w-5xl animate-slide-up" style={{ animationDelay: "320ms" }}>
          <div className="relative overflow-hidden rounded-3xl glass-strong p-6 shadow-elegant sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/15" />
            <div className="relative grid gap-6 sm:grid-cols-3">
              {[
                { icon: Layers, label: "Records Processed", value: "1.26M" },
                { icon: CheckCircle2, label: "Unique Stored", value: "1.09M" },
                { icon: TrendingUp, label: "Validation Rate", value: "98.4%" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/70 p-5 text-left shadow-soft dark:bg-white/5">
                  <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-soft">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold sm:text-5xl">
            Built for <span className="gradient-text">scale & trust</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Six pillars working together to keep your cloud database clean and verified.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl glass-strong p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant animate-slide-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section id="architecture" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold sm:text-5xl">Cloud <span className="gradient-text">architecture</span></h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Every request flows through a clean, auditable pipeline.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl glass-strong p-6 shadow-elegant sm:p-10">
          <div className="space-y-3">
            {[
              { icon: Sparkles, label: "User", sub: "Submits a record via the dashboard" },
              { icon: Server, label: "Flask Application", sub: "Receives the request, dispatches validation" },
              { icon: ShieldCheck, label: "Validation Engine", sub: "Format check + duplicate hash lookup" },
              { icon: Cloud, label: "AWS EC2", sub: "Hosts the Flask API instance" },
              { icon: Database, label: "AWS RDS (MySQL)", sub: "Indexed relational storage" },
              { icon: CheckCircle2, label: "Unique Data Storage", sub: "Only verified records persisted" },
            ].map((step, i, arr) => (
              <div key={step.label}>
                <div className="flex items-center gap-4 rounded-2xl bg-white/70 p-4 shadow-soft transition-all hover:translate-x-1 hover:shadow-elegant dark:bg-white/5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{step.label}</p>
                    <p className="truncate text-sm text-muted-foreground">{step.sub}</p>
                  </div>
                  <span className="hidden rounded-full bg-primary/10 px-2.5 py-1 text-xs font-mono text-primary sm:inline">
                    step {i + 1}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ChevronRight className="h-4 w-4 rotate-90 text-muted-foreground/60" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold sm:text-5xl">
            Technology <span className="gradient-text">stack</span>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stack.map((t) => (
            <div key={t.name} className="rounded-2xl glass-strong p-5 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
              <p className="text-base font-bold">{t.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-10 text-center shadow-elegant sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="relative">
            <h3 className="text-3xl font-bold text-white sm:text-4xl">Ready to clean your data pipeline?</h3>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Open the dashboard and submit your first record. Watch validation happen in real time.
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="mt-7 h-12 rounded-full bg-white px-7 text-base font-semibold text-primary hover:bg-white/90">
                Launch Dashboard
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative mx-auto max-w-7xl border-t border-border/60 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-primary">
              <Cloud className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold">Developed for CodeAlpha Cloud Computing Internship</p>
              <p className="text-xs text-muted-foreground">AWS EC2 · AWS RDS · Flask · MySQL</p>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/60 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/80"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
