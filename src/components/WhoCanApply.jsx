import React from 'react';
import './WhoCanApply.css';

const categories = [
  { id: 1, name: 'D2C Brands', icon: '🛍️' },
  { id: 2, name: 'Consumer Startups', icon: '📱' },
  { id: 3, name: 'MSMEs', icon: '🏭' },
  { id: 4, name: 'SaaS Startups', icon: '💻' },
  { id: 5, name: 'Manufacturing Businesses', icon: '🔧' },
  { id: 6, name: 'Bharat-focused Startups', icon: '🇮🇳' },
];

const WhoCanApply = () => {
  return (
    <section className="section who-section">
      <div className="container">
        <div className="who-content">
          <div className="who-text">
            <h2 className="section-title">Who Can <span className="text-gradient">Apply?</span></h2>
            <p className="who-description">
              Karo Pitch is sector-agnostic, but we hold a special focus on founders building real businesses solving real problems across India. If you are building sustainably and looking for capital to scale, this is your platform.
            </p>
            <div className="who-badges">
              {categories.map((cat) => (
                <div key={cat.id} className="category-badge">
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-name">{cat.name}</span>
                </div>
              ))}
            </div>
            <p className="who-note">
              *Early-stage and growth-stage startups are both welcome to apply.
            </p>
          </div>
          
          <div className="who-visual">
            <div className="circles-container">
              <div className="circle c-large"></div>
              <div className="circle c-medium"></div>
              <div className="circle c-small">
                <div className="center-icon">🏆</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoCanApply;
