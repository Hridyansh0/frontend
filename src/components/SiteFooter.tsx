import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube, ExternalLink } from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";
import { useT } from "@/lib/i18n";

export function SiteFooter() {
  const { t, lang } = useT();

  const quickLinks = [
    { to: "/services", label: t("nav.services") },
    { to: "/news", label: t("nav.news") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const importantLinks = [
    { href: "https://kanpursmartcity.org/disclaimer", label: lang === "hi" ? "अस्वीकरण" : "Disclaimer" },
    { href: "https://kanpursmartcity.org/terms-condition", label: lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions" },
    { href: "https://kanpursmartcity.org/copyright-policy", label: lang === "hi" ? "कॉपीराइट नीति" : "Copyright Policy" },
    { href: "https://kanpursmartcity.org/privacy-policy", label: lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy" },
    { href: "https://kanpursmartcity.org/site-map", label: lang === "hi" ? "साइट मैप" : "Site Map" },
  ];

  const services = [
    { to: "/complaint/register", label: t("nav.register") },
    { to: "/complaint/track", label: t("nav.trackFull") },
    { to: "/services", label: t("footer.citizenLogin") },
  ];

  return (
    <footer className="mt-0 bg-primary text-primary-foreground">
      <div className="h-1 tiranga-bar" />

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand col */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-saffron/20 border border-saffron/40 flex items-center justify-center shrink-0">
              <AshokaChakra size={30} className="text-saffron" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold leading-tight">कानपुर नगर निगम</h3>
              <p className="text-[10px] opacity-70">Kanpur Municipal Corporation</p>
            </div>
          </div>
          <p className="text-sm opacity-75 leading-relaxed mb-5">{t("footer.about")}</p>
          {/* Social */}
          <div className="flex items-center gap-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-saffron transition-colors">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-saffron transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-saffron transition-colors">
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-saffron uppercase tracking-wider">{t("footer.quickLinks")}</h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-saffron transition-colors">
                  <span className="w-1 h-1 rounded-full bg-saffron/60 shrink-0" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <h4 className="font-bold text-sm mt-6 mb-4 text-saffron uppercase tracking-wider">{t("footer.complaintMgmt")}</h4>
          <ul className="space-y-2.5 text-sm">
            {services.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-saffron transition-colors">
                  <span className="w-1 h-1 rounded-full bg-saffron/60 shrink-0" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Important Links */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-saffron uppercase tracking-wider">
            {lang === "hi" ? "महत्वपूर्ण लिंक" : "Important Links"}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {importantLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-saffron transition-colors">
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-60" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Smart City link */}
          <a href="https://kanpursmartcity.org" target="_blank" rel="noreferrer"
            className="mt-6 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-saffron/20 transition-colors text-sm font-semibold"
          >
            🏙️ {lang === "hi" ? "कानपुर स्मार्ट सिटी" : "Kanpur Smart City"}
            <ExternalLink className="w-3 h-3 ml-auto opacity-70" />
          </a>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-saffron uppercase tracking-wider">{t("footer.contact")}</h4>
          <ul className="space-y-3.5 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
              <span className="opacity-80 leading-relaxed">
                मोतीझील, हर्ष नगर<br />कानपुर, उत्तर प्रदेश 208002
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
              <div className="opacity-80">
                <p>हेल्पलाइन: <strong>1533</strong></p>
                <p>0512-2531662</p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <Mail className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
              <span className="opacity-80 text-xs break-all">info@kmc.up.nic.in</span>
            </li>
          </ul>

          {/* Emergency */}
          <div className="mt-5 px-3 py-3 rounded-lg bg-destructive/20 border border-destructive/30">
            <p className="text-xs font-bold text-red-300 mb-1">🚨 {lang === "hi" ? "आपातकाल" : "Emergency"}</p>
            <p className="text-2xl font-display font-bold text-white">1533</p>
            <p className="text-xs opacity-70">{lang === "hi" ? "टोल-फ्री · 24×7" : "Toll-free · 24×7"}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-xs opacity-65 gap-2">
          <p>© {new Date().getFullYear()} कानपुर नगर निगम · {t("footer.copyright")}</p>
          <p>🧹 स्वच्छ कानपुर · 🌿 सुंदर कानपुर · 🇮🇳 विकसित कानपुर</p>
        </div>
      </div>
    </footer>
  );
}
