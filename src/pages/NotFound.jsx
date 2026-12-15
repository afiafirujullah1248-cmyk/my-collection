import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="card">
      <h1>404 - Page Not Found</h1>
      <p>That page does not exist.</p>
      <div className="card-footer">
        <Link className="btn" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  );
}