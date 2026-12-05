import type { Metadata } from "next";
import Script from "next/script";
import { THEME_KEY } from "@/lib/constants";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Count Four";
  let description =
    "Count Four keeps a saved inhale and exhale. A round is one inhale plus one exhale. You mark rounds done, and ROUND_DONE files the count for today.";
  try {
    const brand = await publicBrand();
    company = brand.companyName;
    description = `${company} shows a large second inside white rings. Save inhale and exhale integers from 2 to 8, mark a round done, and file that count.`;
  } catch {
    company = "Count Four";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · A large second`, template: `%s · ${company}` },
    description,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description },
    twitter: { card: "summary", title: company, description },
  };
}

const themeBoot = `(function(){try{var k=${JSON.stringify(THEME_KEY)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="bg-paper font-sans text-ink antialiased">
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
