import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Sidebar from "@/components/Sidebar";
import Cat from "@/components/Cat";
import Coffee from "@/components/Coffee";
import { site } from "@/content/site";

const poppins = Poppins({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--poppins-font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kenishav-design.vercel.app"),
  title: { default: `${site.name}, Designer`, template: `%s · ${site.name}` },
  description: "Kenisha Verma is a product design student designing for the moment something goes wrong. UX, UI and HCI work: SignLingo, EV Trip Planner, Flexprice, Tonight's Pick.",
  openGraph: {
    title: `${site.name}, Designer`,
    description: "I design for the moment things go wrong: a wrong sign, a dead charger, a group that can't decide.",
    images: [{ url: "/images/hero.jpg", width: 1800, height: 1012, alt: `${site.name}, Designer` }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/images/hero.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{var t=sessionStorage.getItem('wipe');if(t){sessionStorage.removeItem('wipe');var d=document.documentElement;d.setAttribute('data-arrive','1');d.style.setProperty('--wt',JSON.stringify(t));d.style.setProperty('--p','1')}}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="shell">
          <Cat />
          <Sidebar />
          <main className="main" id="main">
            {children}
            <footer className="site-foot">
              <p className="credit">
                Made with Claude and{" "}
                <a href={site.links.credit} target="_blank" rel="noopener noreferrer">this Fred Again set</a>
              </p>
              <Coffee />
            </footer>
          </main>
        </div>
        <div className="wipe" id="wipe" aria-hidden="true" />
        <Script src="/cat.js" strategy="afterInteractive" />
        <Script src="/scrollnext.js" strategy="afterInteractive" />
        <Script src="/lightbox.js" strategy="afterInteractive" />
        <Script src="/sections.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
