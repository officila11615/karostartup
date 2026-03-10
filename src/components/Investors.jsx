import React from 'react';
import './Investors.css';

const Investors = () => {
  return (
    <section className="section investors-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Meet Investors Looking for the <span className="text-gradient">Next Big Startup</span></h2>
          <p className="section-subtitle">
            We partner with top VC firms, Angel Networks, and Family Offices across India to provide capital to selected startups.
          </p>
        </div>
        
        <div className="investors-marquee">
          <div className="marquee-content">
            {/* Real logos would go here, using placeholders */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="investor-placeholder">
                <div className="investor-logo-mock"></div>
                <div className="investor-name-mock"></div>
              </div>
            ))}
            {/* Duplicated for infinite scroll effect */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={`dup-${i}`} className="investor-placeholder">
                <div className="investor-logo-mock"></div>
                <div className="investor-name-mock"></div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="investors-stats">
          <div className="istat">
            <h4>50+</h4>
            <p>Active VCs</p>
          </div>
          <div className="istat">
            <h4>200+</h4>
            <p>Angel Investors</p>
          </div>
          <div className="istat">
            <h4>₹250Cr</h4>
            <p>Deployable Capital</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investors;
