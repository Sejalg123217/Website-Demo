import React from "react";

export default function App() {
  return (
    <div style={{ 
      fontFamily: "Arial", 
      padding: "20px",
      backgroundColor: "#f3f4f6",
      minHeight: "100vh"
    }}>
      
      <h1 style={{ color: "#4F46E5", fontSize: "32px", fontWeight: "bold" }}>
        Simple React Website
      </h1>
      <p>This is a very simple website made with React.</p>

      <nav style={{ marginTop: "20px" }}>
        <a href="#home" style={{ marginRight: "10px" }}>Home</a>
        <a href="#about" style={{ marginRight: "10px" }}>About</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="home" style={sectionStyle}>
        <h2>Home</h2>
        <p>Welcome to my simple React website!</p>
      </section>

      <section id="about" style={sectionStyle}>
        <h2>About</h2>
        <p>This website is built using React only.</p>
      </section>

      <section id="contact" style={sectionStyle}>
        <h2>Contact</h2>
        <p>Email: example@mail.com</p>
      </section>

      <footer style={{ marginTop: "50px", textAlign: "center", color: "gray" }}>
        © 2025 Simple React Website
      </footer>
    </div>
  );
}

const sectionStyle = {
  marginTop: "40px",
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
};
