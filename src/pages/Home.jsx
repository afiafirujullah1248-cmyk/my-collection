import { Link } from "react-router-dom";
import { items } from "../data/items";

export default function Home() {
  return (
    <section className="hero-card">
      <h1>Welcome to My Collection</h1>
      <p>Explore my list of places in Chattogram.</p>
      <p className="count-pill">Total items: {items.length}</p>
      <div className="card-footer">
        <Link className="btn" to="/items">
          Go to items
        </Link>
      </div>
    </section>
  );
}