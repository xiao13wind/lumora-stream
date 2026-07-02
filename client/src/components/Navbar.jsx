import React from "react";
import "./Navbar.css";

const Navbar = ({ search, setSearch }) => {
  return (
    <nav className="navbar">
      <h1>Lumora Stream</h1>

      <input
        type="text"
        placeholder="Search movies..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
  );
};

export default Navbar; 