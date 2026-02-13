const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#222",
        color: "#fff",
        padding: "30px 20px",
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p>&copy; {new Date().getFullYear()} Strawberry. All rights reserved.</p>

        {/* Social Links */}
        <div style={{ marginTop: "10px" }}>
          <a href="#" style={socialStyle}>
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" style={socialStyle}>
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" style={socialStyle}>
            <i className="bi bi-instagram"></i>
          </a>
          <a href="#" style={socialStyle}>
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

const socialStyle = {
  color: "#fff",
  margin: "0 10px",
  fontSize: "20px",
  textDecoration: "none",
  transition: "0.3s",
};

export default Footer;
