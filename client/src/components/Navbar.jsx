import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w nav">
      <Link to="/" className="brand serif">
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <circle cx="11" cy="15" r="9" fill="var(--ac)" />
          <circle cx="19" cy="15" r="9" fill="var(--soft)" fillOpacity="0.9" />
        </svg>
        Blood Link
      </Link>
      <nav className="nav-links">
        <Link className="hide-mobile" to="/#donors">Available donors</Link>
        <Link className="hide-mobile" to="/#compat">Compatibility</Link>
        <Link className="hide-mobile" to="/#about">About</Link>
        <Link to="/become-donor" className="btn out small">Become a donor</Link>
        <Link to="/admin/login" className="nav-admin-btn">Admin</Link>
      </nav>
    </header>
  );
}
