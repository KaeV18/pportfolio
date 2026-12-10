import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Sidebar from "@/components/Sidebar";
import Coffee from "@/components/Coffee";
import Motion from "@/components/Motion";
import { site } from "@/content/site";

const poppins = Poppins({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--poppins-font", display: "swap" });
const mono = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--mono-font", display: "swap" });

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

/* Runs before first paint: marks JS, restores the page-wipe arrival, and plays the
   intro once per session (skipped for reduced motion and when arriving from a wipe). */
const INTRO_SCRIPT = `document.documentElement.classList.add('js');try{
var t=sessionStorage.getItem('wipe');
if(t){sessionStorage.removeItem('wipe');var d=document.documentElement;d.setAttribute('data-arrive','1');d.style.setProperty('--wt',JSON.stringify(t));d.style.setProperty('--p','1')}
else if(!sessionStorage.getItem('intro-seen')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
var h=document.documentElement;h.classList.add('intro-on');
setTimeout(function(){h.classList.add('intro-out')},950);
setTimeout(function(){h.classList.remove('intro-on','intro-out');try{sessionStorage.setItem('intro-seen','1')}catch(e){}},1720);
}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="intro" aria-hidden="true">
          <div className="intro-in">
            <span className="intro-name">{site.name}</span>
            <span className="intro-rule" />
            <span className="intro-meta">{site.role}</span>
          </div>
        </div>
        <div className="shell">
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
        <Script src="/scrollnext.js" strategy="afterInteractive" />
        <Script src="/lightbox.js" strategy="afterInteractive" />
        <Script src="/sections.js" strategy="afterInteractive" />
        <Motion />
      </body>
    </html>
  );
}
