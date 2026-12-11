import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { bungaTaburBackground } from "@/components/motifs/SongketDivider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rantau UK — Malaysian Diaspora Network (demo)",
  description:
    "Demo content — fictional organisation. Rantau UK connects Malaysians living in Britain. Built for the WEB '26 hackathon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${jakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Before paint: lets scroll-reveal CSS hide elements only when JS will reveal them.
            Also renders every section in full (see content-visibility in globals.css) as soon as
            an in-page link is used or the URL has a hash, so the jump lands on real heights. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=document.documentElement;h.classList.add('js');" +
              "var all=function(){h.classList.add('cv-all')};if(location.hash)all();" +
              "addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href*=\"#\"]'))all()},true);" +
              "addEventListener('hashchange',all)})();",
          }}
        />
      </head>
      <body className="min-h-screen" style={{ backgroundImage: bungaTaburBackground, backgroundSize: "72px 72px" }}>{children}</body>
    </html>
  );
}
