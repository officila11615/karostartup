import React from 'react';
import './AboutKaroStartup.css';

const AboutKaroStartup = () => {
  return (
    <section id="about-ks" className="section ks-section">
      <div className="container">
        <div className="ks-grid">
          <div className="ks-visual">
            <div className="founder-grid">
              <div className="founder-box f1"></div>
              <div className="founder-box f2"></div>
              <div className="founder-box f3"></div>
              <div className="founder-box f4"></div>
            </div>
            <div className="play-button-overlay">
              <div className="play-icon">▶</div>
            </div>
          </div>
          
          <div className="ks-content">
            <div className="ks-badge">Backed by KaroStartup</div>
            <h2 className="section-title">We’ve Shared Thousands of <span className="text-gradient">Founder Journeys</span></h2>
            <p className="ks-description">
              Over the past 5 years, KaroStartup has grown into one of India’s largest startup storytelling and media platforms. We've document the trials, errors, and triumphs of entrepreneurs from every corner of the country.
            </p>
            <p className="ks-description">
              <strong>Karo Pitch</strong> is the natural evolution of our mission. Instead of just sharing stories, we are now actively connecting these relentless founders with the capital they need to build category-defining businesses.
            </p>
            
            <div className="ks-metrics">
              <div className="ks-metric">
                <span className="metric-num">20M+</span>
                <span className="metric-text">Monthly Reach</span>
              </div>
              <div className="ks-metric">
                <span className="metric-num">5,000+</span>
                <span className="metric-text">Stories Published</span>
              </div>
              <div className="ks-metric">
                <span className="metric-num">500K+</span>
                <span className="metric-text">Community Members</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutKaroStartup;
