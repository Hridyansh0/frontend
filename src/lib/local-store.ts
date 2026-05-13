// Simple frontend-only complaint store using localStorage. No backend.

export type Status = "pending" | "in_progress" | "resolved" | "rejected";

export interface ComplaintRow {
  id: string;
  complaint_number: string;
  citizen_name: string;
  citizen_phone: string;
  email?: string | null;
  category: string;
  subject: string;
  description: string;
  address: string;
  ward: string | null;
  zone?: string | null;
  mohalla?: string | null;
  status: Status;
  priority: "low" | "medium" | "high";
  created_at: string;
}

export interface UpdateRow {
  id: string;
  complaint_id: string;
  status: Status;
  note: string | null;
  created_at: string;
}

const KEY_C = "knn.complaints.v1";
const KEY_U = "knn.complaint_updates.v1";

const isBrowser = () => typeof window !== "undefined";

function read<T>(k: string): T[] {
  if (!isBrowser()) return [];
  try { return JSON.parse(localStorage.getItem(k) || "[]") as T[]; } catch { return []; }
}
function write<T>(k: string, v: T[]) {
  if (!isBrowser()) return;
  localStorage.setItem(k, JSON.stringify(v));
}

export function listComplaints(): ComplaintRow[] {
  return read<ComplaintRow>(KEY_C).sort((a, b) => b.created_at.localeCompare(a.created_at));
}
export function findComplaint(num: string): ComplaintRow | null {
  return read<ComplaintRow>(KEY_C).find((c) => c.complaint_number === num.toUpperCase()) || null;
}
export function listUpdates(complaintId: string): UpdateRow[] {
  return read<UpdateRow>(KEY_U).filter((u) => u.complaint_id === complaintId).sort((a, b) => a.created_at.localeCompare(b.created_at));
}

export function createComplaint(input: Omit<ComplaintRow, "id" | "complaint_number" | "status" | "created_at">): ComplaintRow {
  const now = new Date();
  const stamp = now.getFullYear().toString().slice(-2) + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const row: ComplaintRow = {
    ...input,
    id: crypto.randomUUID(),
    complaint_number: `KNN-${stamp}-${rand}`,
    status: "pending",
    created_at: now.toISOString(),
  };
  const list = read<ComplaintRow>(KEY_C);
  list.push(row);
  write(KEY_C, list);
  // initial update
  const ups = read<UpdateRow>(KEY_U);
  ups.push({
    id: crypto.randomUUID(),
    complaint_id: row.id,
    status: "pending",
    note: "शिकायत दर्ज की गई / Complaint registered",
    created_at: now.toISOString(),
  });
  write(KEY_U, ups);
  return row;
}
