import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-background"></div>
          <div className="cta-content">
            <h2 className="cta-title">Ready to Pitch Your <span className="text-gradient">Startup?</span></h2>
            <p className="cta-subtitle">
              Join the next cohort of visionary founders presenting to India's top investors. Take the leap and accelerate your growth today.
            </p>
            <div className="cta-actions">
              <button className="btn btn-primary btn-lg pulse-animation">Apply Now</button>
              <button className="btn btn-secondary btn-lg btn-partner">Partner With Us</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
