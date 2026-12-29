import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink to="/" className="brand" aria-label="Campus Found home">
          <span className="brand-mark">C</span>
          <span>campus<span className="brand-light">found</span></span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/items">Browse items</NavLink>
          <NavLink to="/report" className="nav-cta">+ Report an item</NavLink>
        </nav>
      </div>
    </header>
  );
}
