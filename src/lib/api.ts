// Simple frontend API helper. No third-party SDK.
// Configure with VITE_API_BASE in .env (e.g. VITE_API_BASE=https://api.example.com)
// If not set, falls back to localStorage so the UI keeps working in dev.

import { createComplaint as localCreate, type ComplaintRow } from "./local-store";

const API_BASE: string = ((import.meta as any)?.env?.VITE_API_BASE as string) || "";

export interface SubmitResult {
  ok: boolean;
  complaint_number?: string;
  error?: string;
  row?: ComplaintRow;
}

export async function submitComplaint(form: {
  citizen_name: string;
  citizen_phone: string;
  email?: string;
  category: string;
  sub_category?: string;
  subject: string;
  description: string;
  address: string;
  ward?: string;
  zone?: string;
  mohalla?: string;
  area?: string;
  location?: string;
  latitude?: string;
  longitude?: string;
  priority?: "low" | "medium" | "high";
  photos?: File[];
}): Promise<SubmitResult> {
  // If API_BASE is configured, do a simple fetch with FormData (multipart)
  if (API_BASE) {
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v == null) return;
        if (k === "photos") return;
        fd.append(k, String(v));
      });
      (form.photos || []).forEach((f) => fd.append("photos", f, f.name));

      const res = await fetch(`${API_BASE}/api/complaints`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok) return { ok: false, error: data?.error || `HTTP ${res.status}` };
      return { ok: true, complaint_number: data?.complaint_number || data?.id };
    } catch (e: any) {
      return { ok: false, error: e?.message || "Network error" };
    }
  }

  // Fallback: store locally so the demo flow works without a backend
  const row = localCreate({
    citizen_name: form.citizen_name,
    citizen_phone: form.citizen_phone,
    email: form.email || null,
    category: form.category,
    subject: form.subject,
    description: form.description,
    address: form.address,
    ward: form.ward || null,
    zone: form.zone || null,
    mohalla: form.mohalla || null,
    priority: form.priority || "medium",
  });
  return { ok: true, complaint_number: row.complaint_number, row };
}
