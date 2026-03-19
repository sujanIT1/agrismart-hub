import { useState } from "react";
import "./Navbar.css";

export default function Navbar({ currentPage, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: "home",   label: "Home",            icon: "🏡" },
    { id: "crops",  label: "Crop Suggestions", icon: "🌱" },
    { id: "market", label: "Marketplace",      icon: "🛒" },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => handleNav("home")}>
          <span className="brand-icon">🌾</span>
          <span className="brand-text">AgriSmart<span className="brand-accent"> Hub</span></span>
        </button>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(link => (
            <li key={link.id}>
              <button
                className={`nav-link ${currentPage === link.id ? "active" : ""}`}
                onClick={() => handleNav(link.id)}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {links.map(link => (
          <button
            key={link.id}
            className={`mobile-link ${currentPage === link.id ? "active" : ""}`}
            onClick={() => handleNav(link.id)}
          >
            <span>{link.icon}</span> {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
