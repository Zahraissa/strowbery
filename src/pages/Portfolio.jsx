const Portfolio = () => {
  return (
    <div style={{ paddingTop: "100px", paddingBottom: "50px", fontFamily: "Poppins, sans-serif" }}>

      {/* Hero / Header */}
      <section style={{ textAlign: "center", marginBottom: "50px" }} data-aos="fade-up">
        <h1>Our Portfolio</h1>
        <p style={{ color: "#666", maxWidth: "600px", margin: "10px auto" }}>
          Explore our recent projects and see the quality of our work.
        </p>
      </section>

      {/* Portfolio Grid */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={portfolioCard}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{ width: "100%", borderRadius: "10px", transition: "0.3s" }}
            />
            <div style={overlay}>
              <h3 style={{ color: "#fff" }}>{project.title}</h3>
              <p style={{ color: "#fff", fontSize: "14px" }}>{project.description}</p>
            </div>
          </div>
        ))}
      </section>

    </div>
  );
};

/* Projects Data */
const projects = [
  {
    title: "E-commerce Website",
    description: "Modern online store built with React and Node.js",
    image: "/assets/img/portfolio1.jpg",
  },
  {
    title: "Mobile App UI/UX",
    description: "Interactive mobile app design for iOS and Android",
    image: "/assets/img/portfolio2.jpg",
  },
  {
    title: "Corporate Website",
    description: "Professional website for a tech company",
    image: "/assets/img/portfolio3.jpg",
  },
  {
    title: "Brand Identity",
    description: "Logo and branding for a startup",
    image: "/assets/img/portfolio4.jpg",
  },
];

/* Styles */
const portfolioCard = {
  position: "relative",
  cursor: "pointer",
  overflow: "hidden",
  borderRadius: "10px",
};

const overlay = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  transition: "0.3s",
};

export default Portfolio;
