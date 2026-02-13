import React, { useState, useEffect } from "react";

const Home = () => {
  // Hero slider images
  const heroImages = [
    "/assets/img/strawberry.jpg",
    "/assets/img/back1.jpg",
    "/assets/img/strawberry2.jpg",
  ];
  const [currentImage, setCurrentImage] = useState(0);

  // Automatic slider change every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", lineHeight: "1.6", color: "#333" }}>

      {/* HERO SECTION with slider */}
      <section
        style={{
          backgroundImage: `url('${heroImages[currentImage]}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          position: "relative",
          transition: "background-image 1s ease-in-out",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
          }}
        ></div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: "800px" }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "20px", lineHeight: "1.2" }}>
            Welcome to Strawberry 🍓
          </h1>
          <p style={{ fontSize: "1.25rem", marginBottom: "30px", color: "#ddd" }}>
            We build modern, fast, and reliable digital solutions for your business.
          </p>
          <a
            href="/contact"
            style={{
              padding: "12px 30px",
              backgroundColor: "#ff4d6d",
              color: "#fff",
              borderRadius: "8px",
              fontWeight: "600",
              textDecoration: "none",
              fontSize: "1rem",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e63950")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4d6d")}
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section style={{ padding: "80px 20px", background: "#f9f9f9" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            gap: "40px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <img
            src="/assets/img/abts.jpg"
            alt="About"
            style={{
              width: "100%",
              maxWidth: "450px",
              borderRadius: "10px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          />

          <div style={{ flex: "1 1 400px" }}>
            <h2>About Our Company</h2>
            <p style={{ lineHeight: "1.8", color: "#555", marginTop: "20px" }}>
              Strawberry is a creative digital platform delivering high-quality web and software solutions.
            </p>
            <p style={{ lineHeight: "1.8", color: "#555" }}>
              Our mission: create simple, beautiful, and user-friendly applications using modern technologies.
            </p>
            <a
              href="/about"
              style={{
                display: "inline-block",
                marginTop: "20px",
                padding: "10px 25px",
                backgroundColor: "#ff4d6d",
                color: "#fff",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#e63950")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4d6d")}
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "80px 20px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <h1>Our Services</h1>
            <p style={{ color: "#666", maxWidth: "600px", margin: "0 auto" }}>
              Explore our key services designed to help your business grow online.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            {services.map((service, index) => (
              <div
                key={index}
                style={cardStyle}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <i className={service.icon} style={iconStyle}></i>
                <h3>{service.title}</h3>
                <p style={textStyle}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "80px 20px", background: "#f9f9f9" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
          <h1>What Our Clients Say</h1>
          <p style={{ color: "#666", maxWidth: "700px", margin: "10px auto 50px" }}>
            We value our clients and their feedback drives us to improve every day.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            {testimonials.map((t, index) => (
              <div
                key={index}
                style={testimonialCard}
              >
                <p style={{ fontStyle: "italic", color: "#555" }}>"{t.feedback}"</p>
                <h4 style={{ marginTop: "15px", color: "#ff4d6d" }}>{t.name}</h4>
                <span style={{ color: "#777", fontSize: "14px" }}>{t.position}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* Services data */
const services = [
  { icon: "bi bi-code-slash", title: "Web Development", description: "We build modern responsive websites using the latest tech." },
  { icon: "bi bi-phone", title: "Mobile Applications", description: "User-friendly mobile apps for Android and iOS." },
  { icon: "bi bi-palette", title: "UI / UX Design", description: "Intuitive and visually stunning designs." },
  { icon: "bi bi-shield-check", title: "System Security", description: "Secure and reliable systems to protect your data." },
  { icon: "bi bi-graph-up", title: "Digital Marketing", description: "Marketing strategies to grow your brand online." },
  { icon: "bi bi-gear", title: "IT Support", description: "Professional technical support and maintenance." },
];

/* Testimonials data */
const testimonials = [
  { name: "Alice Johnson", position: "CEO, TechCorp", feedback: "Strawberry transformed our website into a modern and user-friendly platform!" },
  { name: "Michael Smith", position: "Founder, StartUp Inc.", feedback: "Their mobile app development team delivered on time and exceeded expectations." },
  { name: "Sarah Lee", position: "Marketing Manager, BrandCo", feedback: "The UI/UX design was intuitive and visually stunning. Highly recommend!" },
  { name: "David Brown", position: "CTO, FinTech Solutions", feedback: "Professional IT support and excellent system security solutions." },
];

/* Styles */
const cardStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  transition: "0.3s",
};
const iconStyle = { fontSize: "40px", color: "#ff4d6d", marginBottom: "15px" };
const textStyle = { color: "#555", lineHeight: "1.6" };
const testimonialCard = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  textAlign: "center",
};

export default Home;
