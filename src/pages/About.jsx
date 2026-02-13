import React, { useState } from "react";

const About = () => {
  const [active, setActive] = useState("mission");

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", paddingTop: "100px" }}>

      {/* ================= HERO ================= */}
      <section style={{ textAlign: "center", padding: "60px 20px" }} data-aos="fade-up">
        <h1 style={{ fontSize: "2.8rem", marginBottom: "10px" }}>About Us</h1>
        <p style={{ color: "#8d4040ff", maxWidth: "650px", margin: "0 auto" }}>
          Learn more about who we are, what drives us, and where we are heading.
        </p>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          gap: "50px",
          flexWrap: "wrap",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        {/* IMAGE */}
        <div style={{ flex: "1 1 420px" }} data-aos="fade-right">
          <img
            src="/assets/img/abt us.jpg"
            alt="About Strawberry"
            style={{
              width: "100%",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            }}
          />
        </div>

        {/* TEXT */}
        <div style={{ flex: "1 1 500px" }} data-aos="fade-left">
          <h2 style={{ marginBottom: "15px" }}>Who We Are</h2>
          <p style={{ color: "#555", lineHeight: "1.7" }}>
            Strawberry is a creative digital company focused on delivering modern,
            secure, and user-friendly digital solutions. We help businesses grow
            by transforming ideas into powerful digital products.
          </p>

          {/* BUTTONS */}
          <div style={{ display: "flex", gap: "15px", marginTop: "30px" }}>
            <button
              onClick={() => setActive("mission")}
              style={active === "mission" ? activeBtn : btn}
            >
              Our Mission
            </button>
            <button
              onClick={() => setActive("vision")}
              style={active === "vision" ? activeBtn : btn}
            >
              Our Vision
            </button>
          </div>

          {/* CONTENT SWITCH */}
          <div style={contentBox}>
            {active === "mission" && (
              <p>
                Our mission is to provide high-quality digital solutions that
                empower businesses to succeed in a fast-changing digital world.
                We focus on innovation, reliability, and user satisfaction.
              </p>
            )}

            {active === "vision" && (
              <p>
                Our vision is to become a trusted technology partner recognized
                for creativity, excellence, and impactful digital solutions
                across different industries.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section style={{ background: "#f9f9f9", padding: "70px 20px", marginTop: "50px" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "30px",
            textAlign: "center",
          }}
        >
          {stats.map((stat, index) => (
            <div key={index} style={statCard} data-aos="fade-up" data-aos-delay={index * 100}>
              <h2 style={{ color: "#ff4d6d", fontSize: "2.5rem" }}>{stat.number}</h2>
              <p style={{ color: "#555" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

/* ================= DATA ================= */
const stats = [
  { number: "10+", label: "Years of Experience" },
  { number: "150+", label: "Projects Completed" },
  { number: "100+", label: "Happy Clients" },
  { number: "20+", label: "Awards & Recognitions" },
];

/* ================= STYLES ================= */
const btn = {
  padding: "10px 25px",
  borderRadius: "30px",
  border: "1px solid #ff4d6d",
  background: "transparent",
  color: "#ff4d6d",
  cursor: "pointer",
  fontWeight: "500",
};

const activeBtn = {
  ...btn,
  background: "#ff4d6d",
  color: "#fff",
};

const contentBox = {
  marginTop: "25px",
  padding: "20px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  color: "#555",
  lineHeight: "1.7",
};

const statCard = {
  background: "#fff",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
};

export default About;
