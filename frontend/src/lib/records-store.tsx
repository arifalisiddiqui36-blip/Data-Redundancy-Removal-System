import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Status = "unique" | "duplicate" | "invalid";

export interface RecordItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: Status;
  createdAt: string; // ISO
}

export interface DailyPoint {
  day: string;
  processed: number;
  unique: number;
  duplicates: number;
}

interface RecordsContextValue {
  records: RecordItem[];
  daily: DailyPoint[];
  addRecord: (input: { name: string; email: string; phone: string }) => {
    kind: "success" | "warning" | "error";
    title: string;
    detail: string;
    record?: RecordItem;
  };
  stats: {
    total: number;
    unique: number;
    duplicates: number;
    invalid: number;
    rate: number;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Deterministic seed data — fixed ISO strings so SSR & client render identically.
const SEED: RecordItem[] = [
  { id: 1024, name: "Aanya Sharma", email: "aanya.sharma@cloudmail.io", phone: "+91 98220 11045", status: "unique", createdAt: "2025-06-09T08:14:00.000Z" },
  { id: 1025, name: "Marcus Lee", email: "marcus.lee@northwave.co", phone: "+1 415 555 0188", status: "unique", createdAt: "2025-06-09T11:42:00.000Z" },
  { id: 1026, name: "Priya Nair", email: "priya@codealpha.dev", phone: "+91 90210 33421", status: "duplicate", createdAt: "2025-06-10T03:11:00.000Z" },
  { id: 1027, name: "Diego Alvarez", email: "diego.a@latamcloud.com", phone: "+52 55 1122 8830", status: "unique", createdAt: "2025-06-10T07:27:00.000Z" },
  { id: 1028, name: "Yuki Tanaka", email: "yuki.t@tokyodata.jp", phone: "+81 80 9988 2211", status: "unique", createdAt: "2025-06-10T15:02:00.000Z" },
  { id: 1029, name: "Sofia Rossi", email: "sofia@romacloud.it", phone: "+39 333 4421 990", status: "unique", createdAt: "2025-06-11T02:38:00.000Z" },
  { id: 1030, name: "Liam O'Connor", email: "liam@dublindata.ie", phone: "+353 87 661 4422", status: "unique", createdAt: "2025-06-11T05:21:00.000Z" },
  { id: 1031, name: "Aanya Sharma", email: "aanya.sharma@cloudmail.io", phone: "+91 98220 11045", status: "duplicate", createdAt: "2025-06-11T06:45:00.000Z" },
  { id: 1032, name: "Noah Becker", email: "noah.b@berlincloud.de", phone: "+49 30 88112 003", status: "unique", createdAt: "2025-06-11T09:09:00.000Z" },
];

const SEED_DAILY: DailyPoint[] = [
  { day: "Mon", processed: 142, unique: 118, duplicates: 24 },
  { day: "Tue", processed: 168, unique: 141, duplicates: 27 },
  { day: "Wed", processed: 201, unique: 172, duplicates: 29 },
  { day: "Thu", processed: 189, unique: 158, duplicates: 31 },
  { day: "Fri", processed: 234, unique: 198, duplicates: 36 },
  { day: "Sat", processed: 156, unique: 134, duplicates: 22 },
  { day: "Sun", processed: 178, unique: 152, duplicates: 26 },
];

const RecordsContext = createContext<RecordsContextValue | null>(null);

export function RecordsProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<RecordItem[]>(SEED);

  const addRecord = useCallback<RecordsContextValue["addRecord"]>(
    ({ name, email, phone }) => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();
      const cleanPhone = phone.trim();

      if (!cleanName || !cleanEmail || !cleanPhone) {
        return { kind: "error", title: "Missing Fields", detail: "Please fill in all fields before submitting." };
      }
      if (!EMAIL_RE.test(cleanEmail)) {
        return { kind: "error", title: "Invalid Email Format", detail: `"${cleanEmail}" is not a valid email address.` };
      }

      const isDuplicate = records.some(
        (r) =>
          r.status !== "invalid" &&
          (r.email.toLowerCase() === cleanEmail ||
            r.phone.replace(/\s+/g, "") === cleanPhone.replace(/\s+/g, "")),
      );
      const nextId = Math.max(...records.map((r) => r.id), 1000) + 1;
      const rec: RecordItem = {
        id: nextId,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        status: isDuplicate ? "duplicate" : "unique",
        createdAt: new Date().toISOString(),
      };
      setRecords((prev) => [rec, ...prev]);

      return isDuplicate
        ? { kind: "warning", title: "Redundant Data Detected", detail: "Entry rejected — a matching record already exists.", record: rec }
        : { kind: "success", title: "Unique Data Stored Successfully", detail: `Record #${nextId} saved to AWS RDS.`, record: rec };
    },
    [records],
  );

  const stats = useMemo(() => {
    const total = records.length;
    const unique = records.filter((r) => r.status === "unique").length;
    const duplicates = records.filter((r) => r.status === "duplicate").length;
    const invalid = records.filter((r) => r.status === "invalid").length;
    const validAttempts = total - invalid;
    const rate = validAttempts === 0 ? 100 : Math.round((unique / validAttempts) * 100);
    return { total, unique, duplicates, invalid, rate };
  }, [records]);

  const value = useMemo(
    () => ({ records, daily: SEED_DAILY, addRecord, stats }),
    [records, addRecord, stats],
  );

  return <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>;
}

export function useRecords() {
  const ctx = useContext(RecordsContext);
  if (!ctx) throw new Error("useRecords must be used within RecordsProvider");
  return ctx;
}

// Stable, locale-independent formatter — safe for SSR.
export function formatRecordDate(iso: string) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`;
}
