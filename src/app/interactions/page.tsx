import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import NextPage from "@/components/NextPage";
import InteractionClip from "@/components/InteractionClip";
import Todo from "@/components/Todo";
import { clips, clipSlots, showTodos } from "@/content/site";

export const metadata: Metadata = { title: "Interactions" };

export default function Interactions() {
  return (
    <>
      <PageTitle title="Interactions" count={`${String(clips.length).padStart(2, "0")} clips`} />
      <div className="clips">
        {clips.map((c) => <InteractionClip key={c.src} {...c} />)}
        {showTodos ? clipSlots.map((s) => <div className="clip" key={s}><div className="clip__media" /><Todo>{s}. 5 to 10 s, MP4 or WebM, 2 MB or less, no audio, plus a first-frame poster.</Todo></div>) : null}
      </div>
      <NextPage href="/about/" title="About" />
    </>
  );
}
