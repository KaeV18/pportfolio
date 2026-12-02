import type { Metadata } from "next";
import Ph from "@/components/Ph";
import Reveal from "@/components/Reveal";
import NextPage from "@/components/NextPage";
import PageTitle from "@/components/PageTitle";
import Todo from "@/components/Todo";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  const a = site.about;
  return (
    <>
      <PageTitle title="About" />
      <div className="about-wrap">
        <div className="about-photos">
          {a.portraits.map((src, i) => (
            <Reveal key={src} delay={i * 90} instant={i === 0}>
              <Ph lb natural src={src} ratio="4/5" title={`${site.name}, photo ${i + 1}`} alt={site.name} className={i === 0 ? "lead-photo" : ""} />
            </Reveal>
          ))}
        </div>
        <div className="about-text">
          <Reveal instant><p className="lead">{a.lead}</p></Reveal>
          {site.lookingFor ? <Reveal instant><p className="looking"><b>Looking for:</b> {site.lookingFor}</p></Reveal> : <Todo>Looking for: product design internship, [month YYYY], remote or Delhi NCR. Real details needed.</Todo>}
          {a.howIWork.length ? <Reveal><section className="sec"><h2>How I work</h2><ul className="how">{a.howIWork.map((t) => <li key={t}>{t}</li>)}</ul></section></Reveal> : <Todo>How I work: 3 short points.</Todo>}
          {a.tools ? <Reveal><section className="sec"><h2>Tools</h2><p className="txt">{a.tools}</p></section></Reveal> : <Todo>Tools.</Todo>}
          {a.education.length ? <Reveal><section className="sec"><h2>Education highlights</h2><ul className="how">{a.education.map((t) => <li key={t}>{t}</li>)}</ul></section></Reveal> : <Todo>Education highlights.</Todo>}
          {a.paragraphs.map((t, i) => <Reveal key={i} delay={(i + 1) * 100}><p>{t}</p></Reveal>)}
          <Reveal delay={400}><section className="exp" aria-label="Experience">
            <h2>Experience</h2>
            <ul>
              {a.experience.map((e, i) => (
                <li key={i}><span>{e.place}</span><span>{e.when}</span></li>
              ))}
            </ul>
          </section></Reveal>
        </div>
      </div>
      <NextPage href="/work/" title="Work" />
    </>
  );
}
