import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CATEGORIES_I18N, useT, TRANSLATIONS } from "@/lib/i18n";
import { submitComplaint } from "@/lib/api";
import {
  CheckCircle2, Copy, Tag, AlertCircle, MapPin, User, Phone, Mail,
  Camera, Upload, X, Crosshair, Loader2,
} from "lucide-react";

export const Route = createFileRoute("/complaint/register")({
  head: () => ({
    meta: [
      { title: "शिकायत रजिस्ट्रेशन | Complaint Registration — Kanpur Nagar Nigam" },
      { name: "description", content: "Online citizen complaint registration for Kanpur Municipal Corporation." },
    ],
  }),
  component: RegisterPage,
});

const ZONES = [
  "Zone 1 — Sishamau", "Zone 2 — Govindnagar", "Zone 3 — Kidwai Nagar",
  "Zone 4 — Kalyanpur", "Zone 5 — Barra", "Zone 6 — Panki", "Zone 7 — Naubasta",
];

// Mohalla -> { area, ward, zone }
const MOHALLA_DATA: Record<string, { area: string; ward: string; zone: string }> = {
  "Kakadeo": { area: "Central", ward: "Ward 45", zone: "Zone 2 — Govindnagar" },
  "Swaroop Nagar": { area: "Central", ward: "Ward 48", zone: "Zone 1 — Sishamau" },
  "Kidwai Nagar": { area: "South", ward: "Ward 76", zone: "Zone 3 — Kidwai Nagar" },
  "Govind Nagar": { area: "West", ward: "Ward 62", zone: "Zone 2 — Govindnagar" },
  "Barra": { area: "South-West", ward: "Ward 88", zone: "Zone 5 — Barra" },
  "Kalyanpur": { area: "North-West", ward: "Ward 22", zone: "Zone 4 — Kalyanpur" },
  "Panki": { area: "West", ward: "Ward 14", zone: "Zone 6 — Panki" },
  "Naubasta": { area: "South", ward: "Ward 95", zone: "Zone 7 — Naubasta" },
  "Civil Lines": { area: "Central", ward: "Ward 50", zone: "Zone 1 — Sishamau" },
  "Arya Nagar": { area: "Central", ward: "Ward 47", zone: "Zone 1 — Sishamau" },
  "Juhi": { area: "South", ward: "Ward 70", zone: "Zone 3 — Kidwai Nagar" },
  "Jajmau": { area: "East", ward: "Ward 105", zone: "Zone 7 — Naubasta" },
  "Rawatpur": { area: "North", ward: "Ward 30", zone: "Zone 4 — Kalyanpur" },
  "Yashoda Nagar": { area: "South", ward: "Ward 82", zone: "Zone 5 — Barra" },
  "Chakeri": { area: "East", ward: "Ward 100", zone: "Zone 7 — Naubasta" },
  "Fazalganj": { area: "Central", ward: "Ward 55", zone: "Zone 2 — Govindnagar" },
  "Phoolbagh": { area: "Central", ward: "Ward 52", zone: "Zone 1 — Sishamau" },
};

const SUB_CATEGORIES: Record<string, string[]> = {
  "cat.clean": ["कूड़ा संग्रहण", "सड़क सफाई", "सार्वजनिक शौचालय", "मृत पशु निस्तारण"],
  "cat.water": ["पाइपलाइन रिसाव", "पानी की आपूर्ति बंद", "गंदा पानी", "टैंकर अनुरोध"],
  "cat.light": ["स्ट्रीट लाइट खराब", "नई लाइट लगाना", "हाई मास्ट"],
  "cat.road": ["गड्ढे", "टूटी सड़क", "फुटपाथ", "स्पीड ब्रेकर"],
  "cat.drain": ["नाली जाम", "नाली टूटी", "सीवर ओवरफ्लो"],
  "cat.park": ["पार्क रखरखाव", "पौधारोपण"],
  "cat.illegal": ["अवैध निर्माण", "अतिक्रमण"],
  "cat.mosquito": ["फॉगिंग", "जल जमाव"],
  "cat.stray": ["आवारा कुत्ते", "आवारा गाय"],
  "cat.other": ["अन्य"],
};

function resolveHi(key: string): string {
  return TRANSLATIONS[key]?.hi ?? key;
}

function RegisterPage() {
  const { t, lang } = useT();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ number: string } | null>(null);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [gpsBusy, setGpsBusy] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    citizen_name: "",
    citizen_phone: "",
    email: "",
    category: CATEGORIES_I18N[0],
    sub_category: "",
    subject: "",
    description: "",
    mohalla: "",
    area: "",
    ward: "",
    zone: "",
    address: "",
    location: "",
    latitude: "",
    longitude: "",
    priority: "medium" as "low" | "medium" | "high",
  });

  const onMohalla = (m: string) => {
    const d = MOHALLA_DATA[m];
    setForm((f) => ({
      ...f,
      mohalla: m,
      area: d?.area || "",
      ward: d?.ward || "",
      zone: d?.zone || f.zone,
    }));
  };

  const onCategory = (c: string) => setForm((f) => ({ ...f, category: c, sub_category: "" }));

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files).slice(0, 5 - photos.length).map((file) => ({
      file, url: URL.createObjectURL(file),
    }));
    setPhotos((p) => [...p, ...next]);
  };

  const removePhoto = (i: number) => {
    setPhotos((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, idx) => idx !== i);
    });
  };

  const captureLocation = () => {
    if (!navigator.geolocation) {
      toast.error(lang === "hi" ? "GPS उपलब्ध नहीं" : "GPS unavailable");
      return;
    }
    setGpsBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        setForm((f) => ({ ...f, latitude: lat, longitude: lng, location: `${lat}, ${lng}` }));
        toast.success(lang === "hi" ? "लोकेशन मिल गई" : "Location captured");
        setGpsBusy(false);
      },
      (err) => {
        toast.error((lang === "hi" ? "लोकेशन त्रुटि: " : "Location error: ") + err.message);
        setGpsBusy(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.description.trim() || !form.address.trim() || !form.citizen_name.trim() || form.citizen_phone.length !== 10) {
      toast.error(lang === "hi" ? "कृपया सभी आवश्यक फ़ील्ड भरें (मोबाइल 10 अंकों का)" : "Fill all required fields (10-digit mobile)");
      return;
    }
    setSubmitting(true);
    const res = await submitComplaint({
      ...form,
      category: resolveHi(form.category),
      photos: photos.map((p) => p.file),
    });
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || (lang === "hi" ? "सबमिट विफल" : "Submit failed"));
      return;
    }
    setSuccess({ number: res.complaint_number || "—" });
    photos.forEach((p) => URL.revokeObjectURL(p.url));
  };

  if (success) {
    return (
      <SiteLayout>
        <PageBreadcrumb label={lang === "hi" ? "सफलता" : "Success"} />
        <div className="max-w-xl mx-auto px-4 py-12">
          <div className="bg-white border border-india-green/30 rounded-2xl p-8 shadow-xl text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-india-green/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-12 h-12 text-india-green" />
            </div>
            <h1 className="font-display text-3xl font-bold text-primary mb-2">
              {lang === "hi" ? "शिकायत सफलतापूर्वक दर्ज!" : "Complaint Registered!"}
            </h1>
            <p className="text-muted-foreground mb-6">{lang === "hi" ? "कृपया अपना क्रमांक सुरक्षित रखें।" : "Please save your reference number."}</p>
            <div className="bg-saffron/8 border-2 border-dashed border-saffron rounded-xl p-5 mb-6">
              <p className="text-xs uppercase tracking-wider text-saffron font-bold mb-1">{lang === "hi" ? "शिकायत क्रमांक" : "Complaint No."}</p>
              <p className="font-display text-3xl font-bold text-primary tracking-wider">{success.number}</p>
              <button onClick={() => { navigator.clipboard.writeText(success.number); toast.success("Copied"); }}
                className="mt-2 inline-flex items-center gap-1 text-xs text-saffron hover:underline">
                <Copy className="w-3 h-3" /> {lang === "hi" ? "कॉपी करें" : "Copy"}
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="bg-india-green text-white hover:bg-india-green/90">
                <Link to="/complaint/track">{lang === "hi" ? "ट्रैक करें" : "Track"}</Link>
              </Button>
              <Button asChild variant="outline"><Link to="/">{lang === "hi" ? "मुख्य पृष्ठ" : "Home"}</Link></Button>
            </div>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const subCats = SUB_CATEGORIES[form.category] || [];

  return (
    <SiteLayout>
      <PageBreadcrumb label={lang === "hi" ? "शिकायत रजिस्ट्रेशन" : "Complaint Registration"} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="h-1 tiranga-bar" />
          <div className="px-6 md:px-8 pt-6 pb-2 border-b border-border">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary">
              {lang === "hi" ? "शिकायत रजिस्ट्रेशन" : "Complaint Registration"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {lang === "hi" ? "नागरिक शिकायत निवारण प्रणाली · कानपुर नगर निगम" : "Citizen Grievance Redressal · Kanpur Nagar Nigam"}
            </p>
          </div>

          <form onSubmit={submit} className="p-6 md:p-8 space-y-6">
            <div className="flex gap-3 bg-blue-50 border border-blue-200 rounded-lg p-3">
              <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                {lang === "hi"
                  ? "कृपया सभी (*) चिह्नित फ़ील्ड भरें। शिकायत 7 कार्य दिवस में निपटाई जाएगी।"
                  : "Please fill all (*) marked fields. Complaints are addressed within 7 working days."}
              </p>
            </div>

            <Section icon={<Tag className="w-4 h-4" />} title={lang === "hi" ? "शिकायत श्रेणी" : "Complaint Category"}>
              <Field label={lang === "hi" ? "शिकायत श्रेणी" : "Complaint Category"} required>
                <select value={form.category} onChange={(e) => onCategory(e.target.value)} className={selectCls}>
                  {CATEGORIES_I18N.map((k) => <option key={k} value={k}>{t(k)}</option>)}
                </select>
              </Field>
              <Field label={lang === "hi" ? "उप श्रेणी" : "Sub Category"}>
                <select value={form.sub_category} onChange={(e) => setForm({ ...form, sub_category: e.target.value })} className={selectCls}>
                  <option value="">{lang === "hi" ? "कोड चुनें" : "Select"}</option>
                  {subCats.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <Field label={lang === "hi" ? "मोहल्ला" : "Mohalla"} required>
                <select value={form.mohalla} onChange={(e) => onMohalla(e.target.value)} className={selectCls}>
                  <option value="">{lang === "hi" ? "मोहल्ला का चयन करें" : "Select Mohalla"}</option>
                  {Object.keys(MOHALLA_DATA).map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </Field>
              <Field label={lang === "hi" ? "क्षेत्र" : "Area"}>
                <Input value={form.area} readOnly placeholder={lang === "hi" ? "मोहल्ला से स्वतः" : "Auto select on mohalla"} className="bg-muted/40" />
              </Field>
              <Field label={lang === "hi" ? "वार्ड" : "Ward"}>
                <Input value={form.ward} readOnly placeholder={lang === "hi" ? "मोहल्ला से स्वतः" : "Auto select on mohalla"} className="bg-muted/40" />
              </Field>
              <Field label={lang === "hi" ? "ज़ोन" : "Zone"}>
                <select value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })} className={selectCls}>
                  <option value="">{lang === "hi" ? "ज़ोन चुनें" : "Select Zone"}</option>
                  {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
                </select>
              </Field>
            </Section>

            <Section icon={<User className="w-4 h-4" />} title={lang === "hi" ? "नागरिक जानकारी" : "Citizen Details"}>
              <Field label={lang === "hi" ? "नाम" : "Name"} required>
                <Input value={form.citizen_name} onChange={(e) => setForm({ ...form, citizen_name: e.target.value })}
                  placeholder={lang === "hi" ? "नाम" : "Full name"} required />
              </Field>
              <Field label={lang === "hi" ? "मोबाइल नंबर" : "Mobile Number"} required>
                <div className="flex gap-2">
                  <span className="flex items-center px-3 rounded-lg border border-input bg-muted text-sm font-semibold text-muted-foreground">+91</span>
                  <Input value={form.citizen_phone} onChange={(e) => setForm({ ...form, citizen_phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                    placeholder="10-digit" inputMode="numeric" required className="flex-1" />
                </div>
              </Field>
              <Field label={lang === "hi" ? "ईमेल" : "Email"}>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@example.com" />
              </Field>
              <Field label={lang === "hi" ? "प्राथमिकता" : "Priority"}>
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as any })} className={selectCls}>
                  <option value="low">{lang === "hi" ? "कम" : "Low"}</option>
                  <option value="medium">{lang === "hi" ? "सामान्य" : "Medium"}</option>
                  <option value="high">{lang === "hi" ? "उच्च / आपातकालीन" : "High / Emergency"}</option>
                </select>
              </Field>
            </Section>

            <Section icon={<MapPin className="w-4 h-4" />} title={lang === "hi" ? "स्थान एवं विवरण" : "Location & Details"}>
              <Field label={lang === "hi" ? "विषय" : "Subject"} required full>
                <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder={lang === "hi" ? "जैसे: 3 दिन से कूड़ा नहीं उठा" : "e.g. Garbage not collected for 3 days"}
                  required maxLength={150} />
              </Field>
              <Field label={lang === "hi" ? "शिकायत का विवरण" : "Complaint Description"} required full>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4} required maxLength={1000}
                  placeholder={lang === "hi" ? "समस्या के बारे में विस्तार से लिखें…" : "Describe the problem in detail…"}
                  className="resize-none" />
              </Field>
              <Field label={lang === "hi" ? "स्थान (जगह का नाम)" : "Place Name"} required full>
                <Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                  rows={2} required className="resize-none"
                  placeholder={lang === "hi" ? "कम्प्लेन सम्बंधित जगह का नाम" : "Place related to complaint"} />
              </Field>
              <Field label={lang === "hi" ? "GPS लोकेशन" : "GPS Location"} full>
                <div className="flex gap-2">
                  <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="latitude, longitude" className="flex-1" />
                  <Button type="button" onClick={captureLocation} disabled={gpsBusy}
                    className="bg-india-green text-white hover:bg-india-green/90 shrink-0">
                    {gpsBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crosshair className="w-4 h-4" />}
                    <span className="hidden sm:inline ml-1">{lang === "hi" ? "लाइव लोकेशन" : "Live Location"}</span>
                  </Button>
                </div>
                {form.latitude && (
                  <p className="text-xs text-india-green mt-1.5 font-semibold">
                    📍 {form.latitude}, {form.longitude}
                  </p>
                )}
              </Field>
            </Section>

            {/* Photo upload */}
            <Section icon={<Camera className="w-4 h-4" />} title={lang === "hi" ? "तस्वीर डालिये" : "Upload Photos"}>
              <div className="md:col-span-2">
                <input ref={fileInputRef} type="file" accept="image/*" multiple hidden
                  onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
                <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" hidden
                  onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />

                <div className="flex gap-3 flex-wrap">
                  <Button type="button" variant="outline"
                    onClick={() => fileInputRef.current?.click()} disabled={photos.length >= 5}
                    className="border-saffron text-saffron hover:bg-saffron hover:text-white">
                    <Upload className="w-4 h-4 mr-1" /> {lang === "hi" ? "फ़ाइल चुनें" : "Choose File"}
                  </Button>
                  <Button type="button" variant="outline"
                    onClick={() => cameraInputRef.current?.click()} disabled={photos.length >= 5}
                    className="border-india-green text-india-green hover:bg-india-green hover:text-white">
                    <Camera className="w-4 h-4 mr-1" /> {lang === "hi" ? "कैमरा से लें" : "Take Photo"}
                  </Button>
                  <span className="text-xs text-muted-foreground self-center">
                    {photos.length}/5 {lang === "hi" ? "तस्वीरें" : "photos"}
                  </span>
                </div>

                {photos.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                    {photos.map((p, i) => (
                      <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                        <img src={p.url} alt={`upload-${i}`} className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removePhoto(i)}
                          className="absolute top-1 right-1 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-90 hover:opacity-100">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Section>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <Button asChild type="button" variant="outline" className="px-6">
                <Link to="/">{lang === "hi" ? "रद्द करें" : "Cancel"}</Link>
              </Button>
              <Button type="submit" disabled={submitting}
                className="bg-saffron text-white hover:bg-saffron/90 font-bold px-8 py-3 text-base shadow-md flex-1 sm:flex-none">
                {submitting ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {lang === "hi" ? "जमा हो रही है…" : "Submitting…"}</>
                ) : (lang === "hi" ? "शिकायत जमा करें" : "Submit Complaint")}
              </Button>
            </div>
          </form>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-4">
          {lang === "hi" ? "शिकायत हेल्पलाइन: " : "Complaint Helpline: "}
          <a href="tel:18001805124" className="text-saffron font-bold">1800-180-5124</a>
        </p>
      </div>
    </SiteLayout>
  );
}

const selectCls = "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40";

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-dashed border-border">
        <span className="text-saffron">{icon}</span>
        <h2 className="text-sm font-bold text-primary uppercase tracking-wider">{title}</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">{children}</div>
    </div>
  );
}

function Field({ label, required, full, children }: { label: string; required?: boolean; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <Label className="text-sm font-semibold mb-1.5 block">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
    </div>
  );
}

function PageBreadcrumb({ label }: { label: string }) {
  const { lang } = useT();
  return (
    <div className="bg-muted/60 border-b border-border">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary font-medium">{lang === "hi" ? "होम" : "Home"}</Link>
        <span>/</span>
        <span className="text-saffron font-medium">{lang === "hi" ? "ई-गवर्नेंस" : "E-Governance"}</span>
        <span>/</span>
        <span className="font-medium text-foreground">{label}</span>
      </div>
    </div>
  );
}
