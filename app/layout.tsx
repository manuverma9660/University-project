import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { SiteChatbot } from "@/components/site-chatbot";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";
import "./homepage.css";
import "./header.css";
import "./home-sections.css";
import "./page-visual-motion.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Health Science Education`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    `Explore programmes, research, admissions, and campus life at ${siteConfig.name}.`,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = (await headers()).get("x-pathname") || "";
  const isAdminRoute = pathname.startsWith("/admin");
  return (
    <html lang="en">
      <body className={isAdminRoute ? `admin-shell${pathname === "/admin/login" ? " admin-login-shell" : ""}` : undefined}>
        {!isAdminRoute && <a className="skip-link" href="#main-content">Skip to content</a>}
        {!isAdminRoute && <SiteHeader />}
        {children}
        {!isAdminRoute && <SiteFooter />}
        {!isAdminRoute && <SiteMotion />}
        {!isAdminRoute && <SiteChatbot />}
      </body>
    </html>
  );
}
