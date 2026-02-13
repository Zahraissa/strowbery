import React, { useState, useEffect } from "react";

const images = [
  "/assets/img/contact1.jpg",
  "/assets/img/contact2.jpg",
  "/assets/img/contact3.jpg",
];

const Contact = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", lineHeight: "1.6", color: "#333" }}>
      
      {/* HERO SECTION WITH SLIDER */}
      <section
        style={{
          position: "relative",
          height: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${images[currentImage]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "0.8s ease-in-out",
            zIndex: 1,
          }}
        ></div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <h1>Contact Us</h1>
          <p style={{ color: "#ddd", maxWidth: "600px", margin: "10px auto" }}>
            Have a question or want to work together? Fill out the form below and we'll get back to you!
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            zIndex: 1,
          }}
        ></div>
      </section>

      {/* Contact Form */}
      <section
        style={{
          maxWidth: "800px",
          margin: "-60px auto 50px",
          background: "#fff",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          position: "relative",
          zIndex: 3,
        }}
      >
        {submitted && (
          <p style={{ color: "#28a745", textAlign: "center", marginBottom: "20px" }}>
            Thank you! Your message has been sent.
          </p>
        )}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="6"
            style={textareaStyle}
          />
          <button type="submit" style={buttonStyle}>Send Message</button>
        </form>
      </section>

      {/* Contact Info */}
      <section style={{ maxWidth: "800px", margin: "50px auto 0", textAlign: "center" }}>
        <h2>Our Contact Info</h2>
        <p style={{ color: "#555" }}>Email: info@strawberry.com</p>
        <p style={{ color: "#555" }}>Phone: +255 747 620 809</p>
        <p style={{ color: "#555" }}>Address: 123 Digital Street, Tech City</p>
      </section>
    </div>
  );
};

// Styles
const inputStyle = {
  padding: "12px 15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "1rem",
  outline: "none",
};
const textareaStyle = { ...inputStyle, resize: "none" };
const buttonStyle = {
  padding: "12px 30px",
  backgroundColor: "#ff4d6d",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "0.3s",
};

export default Contact;
