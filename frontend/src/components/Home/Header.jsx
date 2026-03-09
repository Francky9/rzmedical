// src/components/Home/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../css/Home/Header.css";

export default function Header({ onSearch }) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setShowSearch(false);
      setSearchQuery("");
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) setSearchQuery("");
  };

  return (
    <header className={`site-header ${menuOpen ? "menu-open" : ""}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <img src="/images/logoRZ.png" alt="RZ Medical" />
        </Link>

        {/* Navigation desktop */}
        <nav className="nav-desktop">
          <Link to="/">Accueil</Link>
          <Link to="/prod">Produits</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#about">À propos</Link>
          <Link to="/#avantage">Avantages</Link>
          <Link to="/contacts" className="contact-link">
            Contactez-nous
          </Link>
        </nav>

        {/* Actions droite */}
        <div className="header-actions">
          {/* Recherche */}
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              className={`search-input ${showSearch ? "expanded" : ""}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchSubmit}
              autoFocus={showSearch}
            />
            <button className="search-btn" onClick={toggleSearch}>
              <i className={`fas fa-${showSearch ? "times" : "search"}`}></i>
            </button>
          </div>

          {/* Burger */}
          <button
            className={`burger-btn ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Menu mobile overlay */}
      <div className={`mobile-overlay ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          <button className="close-btn" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-times"></i>
          </button>

          <nav className="mobile-nav">
            <Link to="/" onClick={() => setMenuOpen(false)}>Accueil</Link>
            <Link to="/prod" onClick={() => setMenuOpen(false)}>Produits</Link>
            <Link to="/#services" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/#about" onClick={() => setMenuOpen(false)}>À propos</Link>
            <Link to="/#avantage" onClick={() => setMenuOpen(false)}>Avantages</Link>
            <Link to="/contacts" onClick={() => setMenuOpen(false)}>Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}