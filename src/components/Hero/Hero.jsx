import React from "react";
import "./Hero.css";

const bubbles = [
  {
    name: "Sarah K.",
    role: "Founder at TechStart",
    quote: "Candidates wait 3 weeks for replies. We're losing great talent to competitors.",
    photo: "https://i.pinimg.com/736x/eb/16/a7/eb16a71a1038107f9f625459f04a31de.jpg",
  },
  {
    name: "Priya S.",
    role: "CEO at InnovateLabs",
    quote: "I'm the CEO, product lead, and HR. There's zero time to read 200 resumes.",
    photo: "https://i.pinimg.com/736x/2a/7d/4c/2a7d4c4bc1381a476b8b8a85885ac392.jpg",
  },
  {
    name: "Rahul M.",
    role: "Hiring Manager at GrowthCo",
    quote: "Hired on gut feeling. They quit in 2 months. We need data, not guesses.",
    photo: "https://img.freepik.com/premium-photo/passport-photo-man-caucasian-businessman-professional-attire-with-smile_817921-61353.jpg",
  },
  {
    name: "Amit T.",
    role: "Head of HR at ScaleUp",
    quote: "Our best candidates accept other offers while we are still scheduling.",
    photo: "https://imgcdn.stablediffusionweb.com/2025/11/29/7406ea58-6787-4d14-8ca0-80d6b25abf21.webp",
  },
];

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        
        {/* LEFT COLUMN */}
        <div className="side-column">
          {bubbles.slice(0, 2).map((b, i) => (
            <div key={i} className="large-card card-left">
              <div className="large-avatar" style={{ backgroundImage: `url(${b.photo})` }} />
              <div className="card-info">
                <p>"{b.quote}"</p>
                <div className="meta">
                   <strong>{b.name}</strong>
                   <span>{b.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CENTER CONTENT */}
        <div className="hero-content">
          <div className="promo-badge">Trusted by 500+ Startups</div>
          <h1>Hire the best <br/><span className="gradient-text">in half the time.</span></h1>
          <p>
            Stop drowning in resumes. Our AI identifies top-tier talent 
            instantly so you can focus on growing your business.
          </p>
          <div className="cta-group">
            <button className="btn-main">Get Started Free</button>
            <button className="btn-secondary">Book a Demo</button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="side-column">
          {bubbles.slice(2, 4).map((b, i) => (
            <div key={i} className="large-card card-right">
              <div className="large-avatar" style={{ backgroundImage: `url(${b.photo})` }} />
              <div className="card-info">
                <p>"{b.quote}"</p>
                <div className="meta">
                   <strong>{b.name}</strong>
                   <span>{b.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;