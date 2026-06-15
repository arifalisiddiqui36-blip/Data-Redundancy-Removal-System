import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail,
  Phone,
  User,
  ShieldCheck,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Database,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_app/entry")({
  head: () => ({
    meta: [
      { title: "Data Entry — CloudDedup" },
      {
        name: "description",
        content: "Submit new records to the cloud database with live validation.",
      },
    ],
  }),
  component: EntryPage,
});

type Feedback = {
  kind: "success" | "warning" | "error";
  title: string;
  detail: string;
};

function EntryPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
    const response = await fetch("http://127.0.0.1:5000/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result: Feedback = await response.json();

      setFeedback(result);

      if (result.kind === "success") {
        toast.success(result.title, {
          description: result.detail,
        });

        setForm({
          name: "",
          email: "",
          phone: "",
        });
      } else if (result.kind === "warning") {
        toast.warning(result.title, {
          description: result.detail,
        });
      } else {
        toast.error(result.title, {
          description: result.detail,
        });
      }
    } catch (error) {
      const errorFeedback: Feedback = {
        kind: "error",
        title: "Server Connection Failed",
        detail:
          "Flask backend is not running or API connection failed. Please start python app.py.",
      };

      setFeedback(errorFeedback);

      toast.error(errorFeedback.title, {
        description: errorFeedback.detail,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="animate-slide-up">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Submit
        </p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Data Entry</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Every submission is validated and de-duplicated before reaching AWS
          RDS.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-3xl glass-strong p-6 shadow-elegant sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary">
                  <Database className="h-5 w-5 text-primary-foreground" />
                </div>

                <div>
                  <h2 className="text-xl font-bold">Submit a New Record</h2>
                  <p className="text-sm text-muted-foreground">
                    All fields required.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Field id="name" label="Full Name" icon={User}>
                  <Input
                    id="name"
                    placeholder="Arif Siddiqui"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    maxLength={80}
                    required
                    className="h-12 rounded-xl bg-white/70 pl-11 dark:bg-white/5"
                  />
                </Field>

                <Field id="email" label="Email Address" icon={Mail}>
                  <Input
                    id="email"
                    type="email"
                    placeholder="arif@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    maxLength={120}
                    required
                    className="h-12 rounded-xl bg-white/70 pl-11 dark:bg-white/5"
                  />
                </Field>

                <Field id="phone" label="Phone Number" icon={Phone}>
                  <Input
                    id="phone"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                    maxLength={24}
                    required
                    className="h-12 rounded-xl bg-white/70 pl-11 dark:bg-white/5"
                  />
                </Field>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full rounded-xl gradient-primary text-base font-semibold text-primary-foreground shadow-elegant transition-all duration-300 hover:shadow-glow hover:brightness-110"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Activity className="h-4 w-4 animate-spin" />
                      Validating…
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <ShieldCheck className="h-4 w-4" />
                      Validate & Store
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <FeedbackPanel feedback={feedback} />
        </div>
      </div>

      <section className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6">
        <h3 className="text-base font-semibold">Validation States</h3>
        <p className="text-xs text-muted-foreground">
          Examples of every response the engine returns.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StateCard
            kind="info"
            icon={ShieldCheck}
            title="Valid Input"
            desc="All fields pass format validation."
          />

          <StateCard
            kind="success"
            icon={CheckCircle2}
            title="Successfully Stored"
            desc="Record persisted to MySQL database."
          />

          <StateCard
            kind="warning"
            icon={AlertTriangle}
            title="Duplicate Entry"
            desc="Email or phone matched an existing record."
          />

          <StateCard
            kind="error"
            icon={XCircle}
            title="Invalid Email"
            desc="Email format is not valid."
          />
        </div>
      </section>
    </div>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </Label>

      <div className="relative mt-2">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
    </div>
  );
}

function StateCard({
  kind,
  icon: Icon,
  title,
  desc,
}: {
  kind: "info" | "success" | "warning" | "error";
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  const palette = {
    info: "bg-primary/10 text-primary",
    success: "bg-emerald-500/15 text-emerald-700",
    warning: "bg-amber-500/15 text-amber-700",
    error: "bg-rose-500/15 text-rose-700",
  }[kind];

  return (
    <div className="rounded-xl bg-white/60 p-4 shadow-soft dark:bg-white/5">
      <div className={cn("grid h-9 w-9 place-items-center rounded-lg", palette)}>
        <Icon className="h-4 w-4" />
      </div>

      <p className="mt-3 text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}

function FeedbackPanel({ feedback }: { feedback: Feedback | null }) {
  if (!feedback) {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl glass p-8 text-center shadow-soft">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/70 shadow-soft animate-pulse-glow dark:bg-white/10">
          <ShieldCheck className="h-6 w-6 text-primary" />
        </div>

        <p className="mt-4 text-sm font-medium">Awaiting submission</p>

        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
          Validation results and duplicate checks will appear here once you
          submit a record.
        </p>
      </div>
    );
  }

  const palette = {
    success: {
      Icon: CheckCircle2,
      ring: "from-emerald-400/30 to-emerald-500/0",
      chip: "bg-emerald-500/15 text-emerald-700",
      iconBg: "bg-emerald-500 text-white",
    },
    warning: {
      Icon: AlertTriangle,
      ring: "from-amber-400/30 to-amber-500/0",
      chip: "bg-amber-500/15 text-amber-700",
      iconBg: "bg-amber-500 text-white",
    },
    error: {
      Icon: XCircle,
      ring: "from-rose-400/30 to-rose-500/0",
      chip: "bg-rose-500/15 text-rose-700",
      iconBg: "bg-rose-500 text-white",
    },
  }[feedback.kind];

  const Icon = palette.Icon;

  return (
    <div className="relative h-full overflow-hidden rounded-3xl glass-strong p-6 shadow-elegant animate-slide-up sm:p-8">
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60",
          palette.ring
        )}
      />

      <div className="relative">
        <div
          className={cn(
            "grid h-12 w-12 place-items-center rounded-2xl shadow-soft",
            palette.iconBg
          )}
        >
          <Icon className="h-6 w-6" />
        </div>

        <span
          className={cn(
            "mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider",
            palette.chip
          )}
        >
          {feedback.kind}
        </span>

        <h4 className="mt-3 text-xl font-bold">{feedback.title}</h4>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {feedback.detail}
        </p>
      </div>
    </div>
  );
}