import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <h2>{item.name}</h2>
      <span className="badge">{item.category}</span>
      <p className="muted">Area: {item.area}</p>
      <p className="muted">Best Time: {item.bestTime}</p>
      <div className="card-footer">
        <Link className="btn" to={`/items/${item.id}`}>
          Details
        </Link>
      </div>
    </article>
  );
}