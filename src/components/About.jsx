import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content animate-fade-in">
            <h2 className="section-title">
              Bridging the Gap for <span className="text-gradient">Bharat Founders</span>
            </h2>
            <div className="about-text">
              <p>
                Thousands of visionary founders are building amazing businesses across India—from D2C brands to deep-tech and manufacturing. Yet, many struggle with a critical roadblock: <strong>access to top-tier investors and funding</strong>.
              </p>
              <p>
                <strong>Karo Pitch</strong> was created to shatter these barriers. Backed by KaroStartup's 5-year legacy of empowering entrepreneurs, we're building India's most accessible startup discovery platform.
              </p>
              <p>
                We curate high-impact pitch events, connecting selected founders directly with a network of seasoned investors looking for the next big story from Tier-2, Tier-3 cities, and beyond.
              </p>
            </div>
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">🚀</div>
                <span>Curated Pitch Events</span>
              </div>
              <div className="feature">
                <div className="feature-icon">🤝</div>
                <span>Direct Investor Access</span>
              </div>
              <div className="feature">
                <div className="feature-icon">📈</div>
                <span>Mentorship & Scaling</span>
              </div>
            </div>
          </div>
          
          <div className="about-image-wrapper">
            <div className="about-image-card card">
              <div className="card-header">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
              </div>
              <div className="card-body">
                <div className="mock-chart">
                  <div className="bar b1"></div>
                  <div className="bar b2"></div>
                  <div className="bar b3"></div>
                  <div className="bar b4"></div>
                  <div className="bar b5"></div>
                </div>
                <div className="mock-text-line"></div>
                <div className="mock-text-line short"></div>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="image-blob"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
