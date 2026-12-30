import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: "Handmade crafts, artwork, decor and accessories, delivered across Bangladesh.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Marcellus&display=swap" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <footer id="contact" className="mx-auto max-w-6xl px-5 py-12 text-sm text-taupe">
          <p className="font-display text-lg text-ink">{site.name}</p>
          <p>Delivery within Bangladesh. Contact details coming soon.</p>
        </footer>
      </body>
    </html>
  );
}
