type Metric = { value: string; label: string; source?: string };

export default function MetricStrip({ items }: { items: Metric[] }) {
  return (
    <ul className="metrics">
      {items.map((m) => (
        <li key={m.label}>
          <span className="metrics__value">{m.value}</span>
          <span className="metrics__label">{m.label}</span>
          {m.source && <span className="metrics__source">{m.source}</span>}
        </li>
      ))}
    </ul>
  );
}
