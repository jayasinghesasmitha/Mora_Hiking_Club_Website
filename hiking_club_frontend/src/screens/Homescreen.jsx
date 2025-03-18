import React, { useEffect } from "react";
import "../styles/Homescreen.css";
import Slideshow from "../components/Slideshow.jsx";
import { useNavigate } from "react-router-dom";

const Homescreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll(".animate-on-scroll");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="Homescreen">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-overlay"></div>
        <h1 className="hero-title animate-on-scroll">MORA HIKING CLUB</h1>
      </header>

      {/* Statistics Section */}
      <section className="statistics animate-on-scroll">
        <h2>Our Hikes</h2>
        <p>Here are some hikes we completed during the last years.</p>
        <div className="stats-container">
          <div className="stat">
            <h3>50+</h3>
            <p>Hikes</p>
          </div>
          <div className="divider"></div>
          <div className="stat">
            <h3>400+</h3>
            <p>Members</p>
          </div>
          <div className="divider"></div>
          <div className="stat">
            <h3>1,000,000+</h3>
            <p>Steps</p>
          </div>
        </div>
      </section>

      <Slideshow />
    </div>
  );
};

export default Homescreen;
