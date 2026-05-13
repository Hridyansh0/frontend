import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Languages } from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, lang, setLang } = useT();

  const NAV = [
    { to: "/", label: t("nav.home"), exact: true },
    { to: "/services", label: t("nav.services") },
    { to: "/news", label: t("nav.news") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // (auth removed — purely frontend)

  const LangToggle = ({ className = "" }: { className?: string }) => (
    <button
      onClick={() => setLang(lang === "hi" ? "en" : "hi")}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all ${className}`}
      title={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
    >
      <Languages className="w-3.5 h-3.5" />
      {lang === "hi" ? "EN" : "हिं"}
    </button>
  );

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="sc-gradient text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1.5 opacity-85">
              <Phone className="w-3 h-3" /> {t("brand.helpline")}
            </span>
            <span className="opacity-40">|</span>
            <span className="opacity-85">{t("brand.govStrip")}</span>
          </div>
          <div className="sm:hidden flex items-center gap-1.5 opacity-85">
            <Phone className="w-3 h-3" /> {t("brand.helpline")}
          </div>
          <div className="flex items-center gap-2">
            <LangToggle />
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className={`bg-white/98 backdrop-blur-md border-b border-border transition-shadow duration-200 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="relative w-14 h-14 rounded-full sc-gradient flex items-center justify-center shadow-lg ring-2 ring-saffron/30">
              <AshokaChakra size={34} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold text-primary leading-tight font-display">
                  कानपुर नगर निगम
                </h1>
              </div>
              <p className="text-[10px] md:text-xs text-muted-foreground leading-tight">
                Kanpur Municipal Corporation · {lang === "hi" ? "नागरिक सेवा पोर्टल" : "Citizen Service Portal"}
              </p>
            </div>
          </Link>

          <div className="flex-1" />

          {/* Desktop CTA — government style action buttons */}
          <div className="hidden lg:flex items-stretch gap-2">
            <Link to="/complaint/register"
              className="px-4 py-2.5 rounded-md bg-[oklch(0.62_0.10_200)] hover:bg-[oklch(0.55_0.10_200)] text-white text-xs font-bold leading-tight text-center shadow-sm transition-colors flex flex-col justify-center min-w-[140px]">
              <span>{lang === "hi" ? "नागरिको हेतु" : "For Citizens"}</span>
              <span>{lang === "hi" ? "शिकायत निवारण प्रणाली" : "Grievance System"}</span>
            </Link>
            <Link to="/complaint/track"
              className="px-4 py-2.5 rounded-md bg-destructive hover:bg-destructive/90 text-white text-xs font-bold leading-tight text-center shadow-sm transition-colors flex flex-col justify-center min-w-[110px]">
              <span>{lang === "hi" ? "ई-गवर्नेंस" : "E-Governance"}</span>
              <span className="opacity-80 text-[10px] font-normal">{lang === "hi" ? "ट्रैक करें" : "Track"}</span>
            </Link>
            <Link to="/services"
              className="px-4 py-2.5 rounded-md bg-[oklch(0.62_0.10_200)] hover:bg-[oklch(0.55_0.10_200)] text-white text-xs font-bold leading-tight text-center shadow-sm transition-colors flex flex-col justify-center min-w-[110px]">
              <span>{lang === "hi" ? "ऑनलाइन" : "Online"}</span>
              <span>{lang === "hi" ? "संपत्ति कर" : "Property Tax"}</span>
            </Link>
          </div>

          <button className="lg:hidden p-2 rounded-md hover:bg-muted" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop nav bar */}
        <nav className="hidden lg:block border-t border-border/60 bg-primary/[0.03]">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-0.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="flex items-center gap-1 px-4 py-2.5 text-sm font-semibold text-foreground/80 hover:text-primary hover:bg-saffron/8 rounded-none transition-colors relative group"
                    activeProps={{ className: "flex items-center gap-1 px-4 py-2.5 text-sm font-semibold text-saffron border-b-2 border-saffron" }}
                    activeOptions={{ exact: "exact" in n ? n.exact : false }}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="ml-auto">
                <a href="tel:18001805124" className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-destructive hover:text-destructive/80 transition-colors">
                  📞 {lang === "hi" ? "टोल फ्री: 1800-180-5124" : "Toll Free: 1800-180-5124"}
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-white shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg font-semibold text-foreground hover:bg-muted hover:text-primary transition-colors"
                activeProps={{ className: "px-4 py-3 rounded-lg font-semibold text-saffron bg-saffron/10" }}
                activeOptions={{ exact: "exact" in n ? n.exact : false }}
              >
                {n.label}
              </Link>
            ))}
            <div className="h-px bg-border my-2" />
            <LangToggle className="self-start !text-foreground !bg-muted !border-border hover:!bg-muted/80" />
            <Button asChild className="bg-saffron text-white mt-1" onClick={() => setOpen(false)}>
              <Link to="/complaint/register">{t("nav.register")}</Link>
            </Button>
            <Button asChild variant="outline" className="border-india-green text-india-green" onClick={() => setOpen(false)}>
              <Link to="/complaint/track">{t("nav.track")}</Link>
            </Button>
            {/* auth removed */}
          </div>
        </div>
      )}
    </header>
  );
}
