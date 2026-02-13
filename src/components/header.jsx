import React from 'react';
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      style={{
        backgroundColor: "#ffffffff",
        padding: "20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo / Title */}
        <h2 style={{ margin: 0, color: "#333" }}>
         🍓
        </h2>

        {/* Navigation */}
        <nav>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/services" style={linkStyle}>Services</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          <Link to="/portfolio" style={linkStyle}>Portfolio</Link>
          <Link to="/login">Login</Link>

        </nav>
      </div>
    </header>
  );
};

const linkStyle = {
  marginLeft: "20px",
  textDecoration: "none",
  color: "#555",
  fontWeight: "500",
};

export default Header;
