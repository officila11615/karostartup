import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="badge">New Initiative by KaroStartup</div>
          <h1 className="hero-title">
            Pitch Your Startup to <span className="text-gradient">India’s Top Investors.</span>
          </h1>
          <p className="hero-subtitle">
            Karo Pitch is an exclusive platform where early-stage founders from across India—especially Tier-2, Tier-3 cities and Bharat—can pitch their startups directly to investors, raise funding, and scale their businesses.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg">Apply to Pitch</button>
            <button className="btn btn-secondary btn-lg">Explore Startups</button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">5K+</span>
              <span className="stat-label">Founders</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Investors</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">₹50Cr+</span>
              <span className="stat-label">Funding Goal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
