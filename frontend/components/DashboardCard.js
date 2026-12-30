export default function DashboardCard({ title, content, label, mark, tone }) {
  return (
    <article className={`metric-card metric-${tone || 'mint'}`}>
      <div className="metric-topline"><span className="metric-mark" aria-hidden="true">{mark}</span><span className="sample-tag">{label || 'Sample data'}</span></div>
      <p className="metric-value">{content}</p><h2 className="metric-title">{title}</h2>
    </article>
  );
}
