import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <span className="brand">My Collection</span>
      <nav className="links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/items">Items</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}