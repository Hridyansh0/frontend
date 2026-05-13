import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@tanstack/react-router";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-7xl font-bold text-primary font-display">404</h1>
        <h2 className="mt-4 text-2xl font-semibold">पृष्ठ नहीं मिला · Page Not Found</h2>
        <p className="mt-2 text-muted-foreground">जिस पृष्ठ की आप तलाश कर रहे हैं, वह उपलब्ध नहीं है। · The page you are looking for is not available.</p>
        <Link to="/" className="mt-6 inline-block px-5 py-2.5 rounded-md bg-saffron text-saffron-foreground font-semibold">
          मुख्य पृष्ठ · Home
        </Link>
      </div>
    </SiteLayout>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "कानपुर नगर निगम — आधिकारिक नागरिक पोर्टल" },
      { name: "description", content: "कानपुर नगर निगम का आधिकारिक नागरिक सेवा पोर्टल — शिकायत दर्ज करें, ट्रैक करें, और नगर निगम की सेवाओं का लाभ उठाएं।" },
      { name: "author", content: "Kanpur Nagar Nigam" },
      { property: "og:title", content: "कानपुर नगर निगम — आधिकारिक नागरिक पोर्टल" },
      { property: "og:description", content: "कानपुर नगर निगम का आधिकारिक नागरिक सेवा पोर्टल — शिकायत दर्ज करें, ट्रैक करें, और नगर निगम की सेवाओं का लाभ उठाएं।" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "कानपुर नगर निगम — आधिकारिक नागरिक पोर्टल" },
      { name: "twitter:description", content: "कानपुर नगर निगम का आधिकारिक नागरिक सेवा पोर्टल — शिकायत दर्ज करें, ट्रैक करें, और नगर निगम की सेवाओं का लाभ उठाएं।" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/4IEn46EKS4foVc0JpoxAI6Zsh093/social-images/social-1777547050510-shohib.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/4IEn46EKS4foVc0JpoxAI6Zsh093/social-images/social-1777547050510-shohib.webp" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
