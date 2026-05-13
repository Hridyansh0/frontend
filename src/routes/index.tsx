import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SERVICES_I18N, NEWS_I18N, NOTICES_I18N, LEADERS_I18N, useT } from "@/lib/i18n";
import { ArrowRight, FileText, Search, Phone, Calendar, Building2, Droplets, Zap, Truck, Trees, HeartPulse, ScrollText, Home, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "कानपुर नगर निगम — मुख्य पृष्ठ | Kanpur Nagar Nigam — Home" },
      { name: "description", content: "Welcome to the Kanpur Nagar Nigam citizen service portal." },
    ],
  }),
  component: HomePage,
}));

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <NoticeMarquee />
      <QuickActions />
      <StatsBar />
      <OnlineServices />
      <AboutSection />
      <ServicesGrid />
      <LeadersStrip />
      <NewsSection />
      <CTABand />
    </SiteLayout>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  const { t, lang } = useT();
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1600&q=80",
      title: lang === "hi" ? "स्वच्छ कानपुर" : "Clean Kanpur",
      sub: lang === "hi" ? "सशक्त नागरिक" : "Empowered Citizens",
    },
    {
      img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=80",
      title: lang === "hi" ? "स्मार्ट शहर" : "Smart City",
      sub: lang === "hi" ? "बेहतर जीवन" : "Better Living",
    },
    {
      img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1600&q=80",
      title: lang === "hi" ? "विकसित कानपुर" : "Developed Kanpur",
      sub: lang === "hi" ? "डिजिटल भारत" : "Digital India",
    },
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative h-[540px] md:h-[620px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={s.img}
            alt={s.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white animate-fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-saffron/25 border border-saffron/50 text-saffron text-xs font-bold mb-5 backdrop-blur-sm">
            🇮🇳 {lang === "hi" ? "आधिकारिक सरकारी पोर्टल" : "Official Government Portal"}
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-3">
            {slides[current].title}<br />
            <span className="text-saffron">{slides[current].sub}</span>
          </h1>
          <p className="text-sm md:text-base opacity-85 mb-8 leading-relaxed max-w-lg">
            {t("home.heroDesc")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-saffron text-white hover:bg-saffron/90 shadow-lg font-semibold">
              <Link to="/complaint/register"><FileText className="w-4 h-4" /> {t("nav.register")}</Link>
            </Button>
            <Button asChild size="lg" className="glass text-white hover:bg-white/20 border-white/40 font-semibold">
              <Link to="/complaint/track"><Search className="w-4 h-4" /> {t("nav.track")}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all ${i === current ? "w-8 bg-saffron" : "w-3 bg-white/50"}`}
          />
        ))}
      </div>

      {/* Leaders strip on hero */}
      <div className="absolute bottom-0 right-0 hidden xl:flex gap-0">
        {[
          { name: "श्री नरेंद्र मोदी", post: "प्रधानमंत्री", color: "bg-saffron/80" },
          { name: "श्री योगी आदित्यनाथ", post: "मुख्यमंत्री, UP", color: "bg-primary/80" },
        ].map((l) => (
          <div key={l.name} className={`${l.color} backdrop-blur text-white text-center px-5 pt-3 pb-4 w-36`}>
            <div className="w-14 h-14 mx-auto rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-xl font-bold mb-1.5 font-display">
              {l.name.split(" ")[1]?.[0]}
            </div>
            <p className="text-xs font-bold leading-tight">{l.name}</p>
            <p className="text-[10px] opacity-75">{l.post}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── MARQUEE ─────────────── */
function NoticeMarquee() {
  const { t } = useT();
  const notices = NOTICES_I18N.map((k) => t(k));
  return (
    <div className="bg-marquee border-y border-saffron/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-3 py-2.5">
        <span className="shrink-0 px-2.5 py-0.5 bg-saffron text-white text-[10px] font-bold rounded uppercase tracking-wide whitespace-nowrap">
          📣 {t("home.marqueeTag")}
        </span>
        <div className="overflow-hidden flex-1">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {[...notices, ...notices].map((n, i) => (
              <span key={i} className="text-xs text-foreground/75 font-medium">{n}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── QUICK ACTIONS ─────────────── */
function QuickActions() {
  const { t } = useT();
  const actions = [
    { icon: FileText, title: t("home.qa.register"), desc: t("home.qa.registerDesc"), to: "/complaint/register" as const, color: "bg-saffron", border: "border-saffron/30 hover:border-saffron" },
    { icon: Search, title: t("home.qa.track"), desc: t("home.qa.trackDesc"), to: "/complaint/track" as const, color: "bg-india-green", border: "border-india-green/30 hover:border-india-green" },
    { icon: Phone, title: t("home.qa.helpline"), desc: t("home.qa.helplineDesc"), to: "/contact" as const, color: "bg-primary", border: "border-primary/30 hover:border-primary" },
    { icon: Calendar, title: t("home.qa.services"), desc: t("home.qa.servicesDesc"), to: "/services" as const, color: "bg-sc-blue", border: "border-sc-blue/30 hover:border-sc-blue" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {actions.map((a) => (
          <Link key={a.title} to={a.to}
            className={`group bg-white border ${a.border} rounded-xl p-4 md:p-5 shadow-md hover:shadow-xl transition-all card-hover`}
          >
            <div className={`w-11 h-11 ${a.color} text-white rounded-xl flex items-center justify-center mb-3 shadow-sm`}>
              <a.icon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm md:text-base text-foreground mb-0.5 leading-snug">{a.title}</h3>
            <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{a.desc}</p>
            <span className="text-xs font-semibold text-saffron flex items-center gap-1 group-hover:gap-2 transition-all">
              {t("home.qa.open")} <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── STATS ─────────────── */
function StatsBar() {
  const { t } = useT();
  const stats = [
    { value: "45,81,000", label: t("stats.population"), icon: "👥" },
    { value: "110", label: t("stats.wards"), icon: "🗺️" },
    { value: "79.65%", label: t("stats.literacy"), icon: "📚" },
    { value: "605 km²", label: t("stats.area"), icon: "📍" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="sc-gradient rounded-2xl p-8 md:p-10 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className={`text-center ${i < 3 ? "md:border-r border-white/15" : ""}`}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl md:text-4xl font-display font-bold text-saffron mb-0.5">{s.value}</div>
              <div className="text-xs md:text-sm opacity-80">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── ONLINE SERVICES ─────────────── */
function OnlineServices() {
  const { lang } = useT();
  const services = [
    { emoji: "📋", title: lang === "hi" ? "शिकायत पंजीकरण" : "Complaint Registration", href: "/complaint/register" },
    { emoji: "🏠", title: lang === "hi" ? "संपत्ति कर" : "Property Tax", href: "/services" },
    { emoji: "💡", title: lang === "hi" ? "बिजली बिल" : "Electricity Bill", href: "/services" },
    { emoji: "💀", title: lang === "hi" ? "मृत्यु प्रमाण पत्र" : "Death Certificate", href: "/services" },
    { emoji: "🍼", title: lang === "hi" ? "जन्म प्रमाण पत्र" : "Birth Certificate", href: "/services" },
    { emoji: "💧", title: lang === "hi" ? "जल कर" : "Water Tax", href: "/services" },
    { emoji: "🏪", title: lang === "hi" ? "व्यापार लाइसेंस" : "Trade License", href: "/services" },
    { emoji: "🐕", title: lang === "hi" ? "डॉग लाइसेंस" : "Dog License", href: "/services" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading
        kicker={lang === "hi" ? "वर्चुअल सिविक सेंटर" : "Virtual Civic Centre"}
        title={lang === "hi" ? "ऑनलाइन सेवाएं" : "Online Services"}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
        {services.map((s) => (
          <Link key={s.title} to={s.href as any}
            className="group bg-white border border-border hover:border-saffron rounded-xl p-5 text-center card-hover shadow-sm"
          >
            <div className="text-4xl mb-3">{s.emoji}</div>
            <p className="text-sm font-semibold text-foreground leading-tight group-hover:text-saffron transition-colors">{s.title}</p>
            <p className="text-xs text-saffron font-semibold mt-2 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {lang === "hi" ? "देखें" : "View"} <ChevronRight className="w-3 h-3" />
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── ABOUT ─────────────── */
function AboutSection() {
  const { lang } = useT();
  return (
    <section className="bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-0.5 w-8 bg-saffron" />
            <span className="text-xs font-bold tracking-widest uppercase text-saffron">
              {lang === "hi" ? "कानपुर के बारे में" : "About Kanpur"}
            </span>
            <span className="h-0.5 w-8 bg-india-green" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            {lang === "hi" ? "उत्तर प्रदेश का औद्योगिक महानगर" : "UP's Industrial Metropolis"}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4 text-sm md:text-base">
            {lang === "hi"
              ? "कानपुर भारत का 11वाँ सबसे अधिक जनसंख्या वाला शहर और उत्तर प्रदेश का सबसे बड़ा नगरीय समूह है। यह शहर गंगा नदी के दाहिने तट पर स्थित है। यह चमड़े और कपड़ा उत्पादों का प्रसिद्ध उत्पादक और निर्यातक रहा है।"
              : "Kanpur is the 11th most populous urban city in India and largest urban agglomeration in Uttar Pradesh. The city lies on the right bank of the Ganga river. It has been a renowned producer and exporter of leather and textile goods."}
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: lang === "hi" ? "क्षेत्रफल" : "Area", value: "10,863 Sq Km" },
              { label: lang === "hi" ? "सड़क लंबाई" : "Road Length", value: "350 Km" },
              { label: lang === "hi" ? "महिला जनसंख्या" : "Female Population", value: "21,21,000" },
              { label: lang === "hi" ? "युवा (18 से नीचे)" : "Youth (Below 18)", value: "5,09,924" },
            ].map((i) => (
              <div key={i.label} className="bg-white border border-border rounded-lg p-3">
                <p className="text-lg font-bold text-saffron font-display">{i.value}</p>
                <p className="text-xs text-muted-foreground">{i.label}</p>
              </div>
            ))}
          </div>
          <Button asChild className="bg-primary text-white hover:bg-primary/90">
            <Link to="/about">{lang === "hi" ? "और पढ़ें" : "Read More"} <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80"
            alt="Kanpur City"
            className="w-full h-80 object-cover rounded-2xl shadow-xl"
          />
          <div className="absolute -bottom-4 -left-4 bg-saffron text-white px-5 py-4 rounded-xl shadow-lg">
            <p className="text-2xl font-display font-bold">1861</p>
            <p className="text-xs opacity-90">{lang === "hi" ? "नगर निगम स्थापना" : "Municipal Est."}</p>
          </div>
          <div className="absolute -top-4 -right-4 bg-india-green text-white px-5 py-4 rounded-xl shadow-lg text-center">
            <p className="text-xl font-display font-bold">#11</p>
            <p className="text-xs opacity-90">{lang === "hi" ? "भारत में" : "In India"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── SERVICES GRID ─────────────── */
function ServicesGrid() {
  const { t, lang } = useT();
  const icons = [Truck, Droplets, Zap, Building2, Trees, HeartPulse, ScrollText, Home];
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading kicker={t("home.services.kicker")} title={t("home.services.title")} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {SERVICES_I18N.map((s, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div key={s.titleKey}
              className="group bg-white border border-border hover:border-saffron rounded-xl p-5 card-hover shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-saffron/10 text-saffron flex items-center justify-center mb-3 group-hover:bg-saffron group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base mb-1.5 text-foreground">{t(s.titleKey)}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{t(s.descKey)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────── LEADERS ─────────────── */
function LeadersStrip() {
  const { t, lang } = useT();
  const colors = ["bg-saffron", "bg-saffron", "bg-india-green", "bg-primary", "bg-primary"];
  return (
    <section className="bg-muted/40 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading kicker={t("home.leaders.kicker")} title={t("home.leaders.title")} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8">
          {LEADERS_I18N.map((l, idx) => {
            const name = t(l.nameKey);
            const initial = name.split(" ")[1]?.[0] || name[0];
            return (
              <div key={l.nameKey} className="bg-white rounded-xl p-5 text-center border border-border card-hover shadow-sm">
                <div className={`w-24 h-24 mx-auto rounded-full overflow-hidden ${colors[idx] || "bg-primary"} flex items-center justify-center text-3xl text-white font-display font-bold mb-3 ring-4 ring-background shadow-md`}>
                  {l.photo ? (
                    <img src={l.photo} alt={name} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <span>{initial}</span>
                  )}
                </div>
                <h4 className="font-bold text-sm leading-snug">{name}</h4>
                <p className="text-xs text-muted-foreground mt-1 leading-tight">{t(l.postKey)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── NEWS ─────────────── */
function NewsSection() {
  const { t } = useT();
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
        <SectionHeading kicker={t("home.news.kicker")} title={t("home.news.title")} align="left" />
        <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
          <Link to="/news">{t("home.news.all")} <ArrowRight className="w-4 h-4" /></Link>
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {NEWS_I18N.map((n) => (
          <article key={n.titleKey} className="group bg-white border border-border hover:border-saffron rounded-xl p-6 card-hover shadow-sm">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <Calendar className="w-3 h-3 text-saffron" /> {t(n.dateKey)}
              <span className="ml-auto px-2 py-0.5 bg-saffron/10 text-saffron rounded text-[10px] font-bold uppercase">
                {t("home.news.kicker").split(" ")[0]}
              </span>
            </div>
            <h3 className="font-bold text-base mb-2 leading-snug group-hover:text-saffron transition-colors">{t(n.titleKey)}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t(n.excerptKey)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── CTA ─────────────── */
function CTABand() {
  const { t, lang } = useT();
  return (
    <section className="max-w-7xl mx-auto px-4 mb-16">
      <div className="relative overflow-hidden sc-gradient rounded-2xl p-8 md:p-12 text-center text-white">
        {/* Decorative circles */}
        <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-saffron/25 border border-saffron/40 text-saffron text-xs font-bold mb-4">
            🏙️ {lang === "hi" ? "कानपुर स्मार्ट सिटी" : "Kanpur Smart City"}
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-3">{t("home.cta.title")}</h2>
          <p className="opacity-85 mb-7 max-w-xl mx-auto text-sm md:text-base">{t("home.cta.desc")}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg" className="bg-saffron text-white hover:bg-saffron/90 shadow-lg font-bold">
              <Link to="/complaint/register"><FileText className="w-4 h-4" /> {t("home.cta.btn")}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 font-semibold">
              <Link to="/about">{lang === "hi" ? "और जानें" : "Learn More"} <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── SHARED HEADING ─────────────── */
function SectionHeading({ kicker, title, align = "center" }: { kicker: string; title: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div className={`flex items-center gap-2 mb-2 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-0.5 w-8 bg-saffron" />
        <span className="text-xs font-bold tracking-widest uppercase text-saffron">{kicker}</span>
        <span className="h-0.5 w-8 bg-india-green" />
      </div>
      <h2 className="font-display text-2xl md:text-4xl font-bold text-primary">{title}</h2>
    </div>
  );
}
