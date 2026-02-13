import React from 'react'

const Services = () => {
  return (
    <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Section Title */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1>Our Services</h1>
          <p style={{ color: "#666", maxWidth: "600px", margin: "0 auto" }}>
            We provide high-quality digital services designed to help your
            business grow and succeed online.
          </p>
        </div>

        {/* Services Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
          }}
        >
          {/* Card 1 */}
          <div style={cardStyle}>
            <i className="bi bi-code-slash" style={iconStyle}></i>
            <h3>Web Development</h3>
            <p style={textStyle}>
              We build fast, responsive and modern websites using the latest
              technologies.
            </p>
          </div>

          {/* Card 2 */}
          <div style={cardStyle}>
            <i className="bi bi-phone" style={iconStyle}></i>
            <h3>Mobile Applications</h3>
            <p style={textStyle}>
              We design and develop user-friendly mobile applications for
              Android and iOS.
            </p>
          </div>

          {/* Card 3 */}
          <div style={cardStyle}>
            <i className="bi bi-palette" style={iconStyle}></i>
            <h3>UI / UX Design</h3>
            <p style={textStyle}>
              Clean, modern and intuitive designs that improve user experience.
            </p>
          </div>

          {/* Card 4 */}
          <div style={cardStyle}>
            <i className="bi bi-shield-check" style={iconStyle}></i>
            <h3>System Security</h3>
            <p style={textStyle}>
              Secure and reliable systems to protect your data and users.
            </p>
          </div>

          {/* Card 5 */}
          <div style={cardStyle}>
            <i className="bi bi-graph-up" style={iconStyle}></i>
            <h3>Digital Marketing</h3>
            <p style={textStyle}>
              Strategies that help your brand reach more customers online.
            </p>
          </div>

          {/* Card 6 */}
          <div style={cardStyle}>
            <i className="bi bi-gear" style={iconStyle}></i>
            <h3>IT Support</h3>
            <p style={textStyle}>
              Professional technical support and system maintenance services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Styles */
const cardStyle = {
  background: "#ffffff",
  padding: "30px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
};

const iconStyle = {
  fontSize: "40px",
  color: "#ff4d6d",
  marginBottom: "15px",
};

const textStyle = {
  color: "#555",
  lineHeight: "1.6",
};

export default Services;
