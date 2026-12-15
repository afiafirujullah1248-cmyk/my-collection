import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";

export default function ItemDetail() {
  const { id } = useParams();
  const numericId = Number(id);
  const item = items.find((entry) => entry.id === numericId);

  if (!item) {
    return (
      <section className="card">
        <h1>Item Not Found</h1>
        <div className="status">No item found for id &quot;{id}&quot;.</div>
        <div className="card-footer">
          <Link className="btn" to="/items">
            Back to list
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="card">
      <h1>{item.name}</h1>
      <table className="detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{item.id}</td>
          </tr>
          <tr>
            <th>Name</th>
            <td>{item.name}</td>
          </tr>
          <tr>
            <th>Category</th>
            <td>{item.category}</td>
          </tr>
          <tr>
            <th>Area</th>
            <td>{item.area}</td>
          </tr>
          <tr>
            <th>Best Time</th>
            <td>{item.bestTime}</td>
          </tr>
        </tbody>
      </table>
      <div className="card-footer">
        <Link className="btn" to="/items">
          Back to list
        </Link>
      </div>
    </section>
  );
}