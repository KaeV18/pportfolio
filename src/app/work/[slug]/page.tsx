import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Ph from "@/components/Ph";
import Reveal from "@/components/Reveal";
import NextPage from "@/components/NextPage";
import Showcase from "@/components/Showcase";
import DecisionCard from "@/components/DecisionCard";
import MetricStrip from "@/components/MetricStrip";
import SectionNav from "@/components/SectionNav";
import BeforeAfter from "@/components/BeforeAfter";
import Todo from "@/components/Todo";
import { projects, defaultProcess, showTodos } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.name ?? "Work" };
}

const Sec = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <Reveal>
    <section id={id} data-sec className="sec">
      <h2>{title}</h2>
      {children}
    </section>
  </Reveal>
);
const Txt = ({ children }: { children: React.ReactNode }) => <p className="txt">{children}</p>;

/* Scroll showcase = product screens only: no research, personas, flows, wireframes or design-system slides. */
const NOT_PRODUCT = new Set(["ev-04", "ev-06", "ev-10", "ev-13", "ev-20", "ev-22", "ev-23", "ev-29", "sl-never", "sl-visual", "sl-points"].map((n) => `/images/cases/${n}.jpg`));

/* EV Trip Planner: one phone screen per scroll step, taken from the hi-fi frames in Figma. */
const EV_SCREENS: { src: string; title: string; text: string }[] = [
  ["s04", "Home", "Your car, its charge and saved plans, with chargers on the map."],
  ["s05", "Plan a trip", "Choose where from and to, add a stop, pick when to leave."],
  ["s06", "Range check", "Battery, speed, AC and passengers give a realistic range."],
  ["s07", "Route and stops", "Distance, drive time, arrival battery and the suggested stop."],
  ["s08", "Trip plan", "The whole drive in one list, with an offline pack and low-battery alert."],
  ["s09", "Choose a stop", "Other stops ranked by battery on arrival, free chargers and wait."],
  ["s11", "Live trip", "Guidance with the next charging stop in view."],
  ["s13", "Charging", "Charge level, time left and cost so far."],
  ["s15", "Low-battery alert", "At 15% it names the nearest charger that fits."],
  ["s18", "Station goes down", "The app spots the failure and offers a backup before you get there."],
  ["s19", "Backup plan", "The replacement stop, extra distance, time and cost."],
  ["s21", "Backup out of reach", "If the backup is too far, it shows what that costs and your options."],
  ["s23", "Offline", "With no signal it still shows the last known stop and says how old it is."],
].map(([k, title, text]) => ({ src: `/images/cases/ev-${k}.webp`, title, text }));

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const steps = p.process?.length ? p.process : defaultProcess;
  const menu: [string, string][] = [
    p.problem ? ["Problem", "problem"] : null,
    ["Process", "process"],
    p.decisions?.length ? ["Decisions", "decisions"] : null,
    p.solution ? ["Solution", "solution"] : null,
    p.gallery?.length ? ["Screens", "screens"] : null,
    p.results ? ["Results", "results"] : null,
  ].filter(Boolean) as [string, string][];
  const show = p.slug === "ev-trip-planner" ? EV_SCREENS : [
    ...(p.cover ? [] : []),
    ...(p.gallery ?? []).filter((g) => !NOT_PRODUCT.has(g.src)).map((g) => {
      const [t, ...rest] = g.caption.split(/:\s+/);
      return { src: g.src, title: rest.length ? t : g.caption, text: rest.length ? rest.join(": ") : undefined };
    }),
  ];
  return (
    <>
      <Link href="/work/" className="back">← Work</Link>
      {show.length ? <Showcase name={p.name} claim={p.claim} steps={show} portrait={p.slug === "ev-trip-planner"} /> : null}
      <div className="meta-grid">
        {[["Role", p.role], ["Team", p.team], ["Timeline", p.duration], ["Tools", p.tools]].filter(([, v]) => v).map(([l, v]) => (
          <div key={l}><p className="eyebrow">{l}</p><p>{v}</p></div>
        ))}
      </div>
      {p.stats?.length ? <MetricStrip items={p.stats} /> : null}

      <SectionNav sections={menu.map(([label, id]) => ({ id, label }))} />

      {p.problem ? (
        <Reveal>
          <section id="problem" data-sec className="sec duo">
            <div><h2>Problem</h2><Txt>{p.problem}</Txt></div>
            {p.constraints ? <div><h2>Constraints</h2><Txt>{p.constraints}</Txt></div> : null}
          </section>
        </Reveal>
      ) : null}

      <Reveal>
        <section id="process" data-sec className="sec" aria-label="Process">
          <div className="sec-head"><h2>Process</h2><span className="counter">{String(steps.length).padStart(2, "0")} steps</span></div>
          <div className={steps.some((s) => s.img) ? "rail" : "steps-text"} tabIndex={0}>
            {steps.map((s, n) => (
              <figure className="pstep" key={n}>
                {s.img ? <Ph lb src={s.img} label="" ratio="4/3" title={`${s.label}`} /> : null}
                <figcaption>
                  <span className="counter">{String(n + 1).padStart(2, "0")} · {s.label}</span>
                  <span>{s.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>

      {p.decisions?.length ? (
        <Sec id="decisions" title="Key decisions">
          {p.decisions.map((d, n) => (
            <div className={`decision${n % 2 ? " flip" : ""}${d.img ? "" : " noimg"}`} key={d.title}>
              {d.img ? <Ph lb natural src={d.img} label="" title={d.title} /> : null}
              <div className="d">
                <DecisionCard title={d.title} tried={d.tried} why={d.why} tradeoff={d.tradeoff} evidence={d.evidence} />
              </div>
            </div>
          ))}
        </Sec>
      ) : null}
      {p.solution ? (
        <Sec id="solution" title="Solution">
          <Txt>{p.solution}</Txt>
          {p.link ? <p className="txt"><a className="strong" href={p.link.href} target="_blank" rel="noopener noreferrer">{p.link.label} <span className="arrow">→</span></a></p> : null}
        </Sec>
      ) : null}
      {p.beforeAfter?.length ? <Sec id="before-after" title="Before and after">{p.beforeAfter.map((b) => <BeforeAfter key={b.before} {...b} />)}</Sec> : null}
      {showTodos && p.todos?.length ? <Sec id="todo" title="Still needed from Kenisha">{p.todos.map((t) => <Todo key={t}>{t}</Todo>)}</Sec> : null}
      {p.results ? <Sec id="results" title="Results"><Txt>{p.results}</Txt></Sec> : null}
      <NextPage href={`/work/${next.slug}/`} title={next.name} />
    </>
  );
}
