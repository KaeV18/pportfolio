type Entry = { date: string; title: string; href?: string; tag?: string };

export default function Log({ entries }: { entries: Entry[] }) {
  return (
    <section className="log" aria-labelledby="log-h">
      <h2 id="log-h" className="log__h">Log</h2>
      <ol className="log__list">
        {entries.map((e) => (
          <li key={e.date + e.title}>
            <time className="log__date">{e.date}</time>
            {e.href ? <a href={e.href}>{e.title}</a> : <span>{e.title}</span>}
            {e.tag && <span className="log__tag">{e.tag}</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
