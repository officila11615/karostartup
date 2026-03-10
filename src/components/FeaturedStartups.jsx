import React from 'react';
import './FeaturedStartups.css';

const startups = [
  {
    id: 1,
    name: 'Bharat Agritech',
    category: 'AgriTech',
    description: 'Empowering farmers with AI-driven weather prediction and supply chain transparency.',
    raised: '₹2.5Cr',
    image: 'bg1'
  },
  {
    id: 2,
    name: 'Loom & Thread',
    category: 'D2C Fashion',
    description: 'Sustainable, hand-woven apparel directly from artisans to consumers worldwide.',
    raised: '₹1Cr',
    image: 'bg2'
  },
  {
    id: 3,
    name: 'MediSync',
    category: 'HealthTech',
    description: 'A comprehensive SaaS platform digitizing clinic management for Tier-3 cities.',
    raised: '₹5Cr',
    image: 'bg3'
  }
];

const FeaturedStartups = () => {
  return (
    <section id="startups" className="section featured-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Startups <span className="text-gradient">Funded & Scaling</span></h2>
          <p className="section-subtitle">
            A glimpse into the diverse array of high-growth businesses that have leveraged our network.
          </p>
        </div>
        
        <div className="startups-grid">
          {startups.map(startup => (
            <div className="startup-card card" key={startup.id}>
              <div className={`startup-image ${startup.image}`}></div>
              <div className="startup-content">
                <div className="startup-meta">
                  <span className="startup-category">{startup.category}</span>
                </div>
                <h3 className="startup-name">{startup.name}</h3>
                <p className="startup-desc">{startup.description}</p>
                <div className="startup-footer">
                  <div className="raised-amount">
                    <span>Raised</span>
                    <strong>{startup.raised}</strong>
                  </div>
                  <button className="btn btn-secondary btn-sm">View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: '3rem' }}>
          <button className="btn btn-secondary btn-lg">Explore All Startups</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;
