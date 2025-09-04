import React from "react";
import "./App.css";

function App() {
  return (
    <div className="hero-bg">
      <nav className="nav">
        <div className="nav__logo">
          <span className="nav__logo-text">Don Codes</span>
        </div>
        <ul className="nav__menu">
          <li className="nav__item">
            <a href="#">Start</a>
          </li>
          <li className="nav__item">
            <a href="#">Features</a>
          </li>
          <li className="nav__item">
            <a href="#">Resources</a>
          </li>
          <li className="nav__item">
            <a href="#">Help</a>
          </li>
          <li className="nav__item">
            <a href="#">Pricing</a>
          </li>
        </ul>
        <div className="nav__actions">
          <a href="#" className="nav__login">
            Login
          </a>
          <a href="#" className="nav__cta">
            Get Started
          </a>
        </div>
      </nav>
      <main className="hero">
        <div className="hero__pill">
          <span className="hero__pill-icon">✨</span>
          <span className="hero__pill-text">More than a website builder</span>
        </div>
        <h1 className="hero__title">Your site should do more than look good</h1>
        <p className="hero__subtitle">
          Craftify unites marketers, designers, and developers to create,
          manage, and optimize impactful web experiences
        </p>
        <div className="hero__ctas">
          <a href="#" className="hero__cta hero__cta--primary">
            Start Building Now
          </a>
          <a href="#" className="hero__cta hero__cta--secondary">
            Watch video
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;
