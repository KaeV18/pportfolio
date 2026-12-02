type Props = { title: string; tried?: string; why: string; tradeoff: string; evidence?: string };

export default function DecisionCard({ title, tried, why, tradeoff, evidence }: Props) {
  return (
    <article className="dcard">
      <h3 className="dcard__title">{title}</h3>
      <dl className="dcard__grid">
        {tried && (<><dt>Tried first</dt><dd>{tried}</dd></>)}
        <dt>Why</dt><dd>{why}</dd>
        <dt>Trade-off</dt><dd>{tradeoff}</dd>
        {evidence && (<><dt>Evidence</dt><dd>{evidence}</dd></>)}
      </dl>
    </article>
  );
}
