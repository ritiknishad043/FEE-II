import Icon from "./Icon";

export default function Section({ title, emptyText }) {
  return (
    <section className="section">
      <div className="row">
        <h3>{title}</h3>
        <a href="#" className="view-all">View all <Icon name="filter" /></a>
      </div>
      <div className="card empty">{emptyText}</div>
    </section>
  );
}
