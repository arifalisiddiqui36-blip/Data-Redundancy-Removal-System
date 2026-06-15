import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  CheckCircle2,
  Inbox,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/_app/records")({
  head: () => ({
    meta: [
      { title: "Records — CloudDedup" },
      {
        name: "description",
        content:
          "Search, filter, and browse every record stored in the cloud database.",
      },
    ],
  }),
  component: RecordsPage,
});

const PAGE_SIZE = 6;
type SortKey = "id" | "name" | "created_at";

type RecordItem = {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
};

function RecordsPage() {
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

useEffect(() => {
  fetch("http://127.0.0.1:5000/api/records")
    .then((res) => res.json())
    .then((data) => setRecords(data))
    .catch((err) => console.error("Failed to fetch records:", err));
}, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let rows = records.filter((r) => {
      if (!q) return true;

      return (
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        String(r.id).includes(q)
      );
    });

    rows = [...rows].sort((a, b) => {
      let cmp = 0;

      if (sortKey === "id") cmp = a.id - b.id;
      else if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else cmp = a.created_at.localeCompare(b.created_at);

      return sortDir === "asc" ? cmp : -cmp;
    });

    return rows;
  }, [records, query, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="animate-slide-up">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Storage
        </p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
          Records Management
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Search and browse every unique record stored in MySQL database.
        </p>
      </header>

      <div className="rounded-2xl glass-strong p-5 shadow-soft sm:p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex sm:flex-wrap sm:items-center">
          <div className="relative min-w-0 sm:flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search by name, email, phone or ID…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              className="h-11 rounded-xl bg-white/70 pl-10 dark:bg-white/5"
            />
          </div>

          <Badge
            variant="secondary"
            className="hidden rounded-full bg-white/70 px-3 py-1 backdrop-blur sm:inline-flex dark:bg-white/5"
          >
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </Badge>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-border/50">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 bg-white/40 hover:bg-white/40 dark:bg-white/[0.03]">
                  <SortableHead
                    label="ID"
                    active={sortKey === "id"}
                    dir={sortDir}
                    onClick={() => toggleSort("id")}
                    className="w-24"
                  />

                  <SortableHead
                    label="Name"
                    active={sortKey === "name"}
                    dir={sortDir}
                    onClick={() => toggleSort("name")}
                  />

                  <TableHead>Email</TableHead>

                  <TableHead className="hidden md:table-cell">
                    Phone
                  </TableHead>

                  <TableHead>Status</TableHead>

                  <SortableHead
                    label="Date Added"
                    active={sortKey === "created_at"}
                    dir={sortDir}
                    onClick={() => toggleSort("created_at")}
                    className="hidden sm:table-cell"
                  />
                </TableRow>
              </TableHeader>

              <TableBody>
                {pageRows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <EmptyState />
                    </TableCell>
                  </TableRow>
                ) : (
                  pageRows.map((r) => (
                    <TableRow
                      key={r.id}
                      className="border-border/40 transition-colors hover:bg-primary/5"
                    >
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        #{r.id}
                      </TableCell>

                      <TableCell className="font-medium">{r.name}</TableCell>

                      <TableCell className="text-muted-foreground">
                        {r.email}
                      </TableCell>

                      <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                        {r.phone}
                      </TableCell>

                      <TableCell>
                        <StatusPill />
                      </TableCell>

                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {new Date(r.created_at).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        {filtered.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Showing {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length}
            </p>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-9 w-9 rounded-lg"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <span className="px-3 text-sm font-medium tabular-nums">
                {safePage} / {totalPages}
              </span>

              <Button
                variant="outline"
                size="icon"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="h-9 w-9 rounded-lg"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SortableHead({
  label,
  active,
  dir,
  onClick,
  className,
}: {
  label: string;
  active: boolean;
  dir: "asc" | "desc";
  onClick: () => void;
  className?: string;
}) {
  return (
    <TableHead className={className}>
      <button
        onClick={onClick}
        className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider hover:text-foreground"
      >
        {label}
        <ArrowUpDown
          className={cn(
            "h-3 w-3 transition-opacity",
            active ? "opacity-100 text-primary" : "opacity-40 group-hover:opacity-70"
          )}
        />
        {active && <span className="sr-only">{dir}</span>}
      </button>
    </TableHead>
  );
}

function StatusPill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-700">
      <CheckCircle2 className="h-3 w-3" />
      Unique
    </span>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-muted">
        <Inbox className="h-6 w-6 text-muted-foreground" />
      </div>

      <p className="text-sm font-medium">No records found</p>

      <p className="max-w-sm text-xs text-muted-foreground">
        Submit data from the Entry page to see MySQL records here.
      </p>
    </div>
  );
}