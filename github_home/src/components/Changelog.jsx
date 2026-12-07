export default function Changelog({ items }) {
  return (
    <aside className="changelog card">
      <h3>Latest from our changelog</h3>
      {items.map((item) => (
        <div key={item.title} className="log-item">
          <small>{item.date}</small>
          <p>{item.title}</p>
        </div>
      ))}
      <a href="#">View changelog →</a>
    </aside>
  );
}
