import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    id: 1,
    title: 'Apply with your pitch deck',
    description: 'Submit your startup details, deck, and vision through our simple platform.',
    icon: '📝'
  },
  {
    id: 2,
    title: 'Get shortlisted by KaroStartup',
    description: 'Our expert team reviews applications to find high-potential founders.',
    icon: '🔍'
  },
  {
    id: 3,
    title: 'Pitch live to investors',
    description: 'Present your business directly to a curated panel of top-tier investors.',
    icon: '🎤'
  },
  {
    id: 4,
    title: 'Raise funding and scale',
    description: 'Secure capital, gain mentorship, and connect with the right partners.',
    icon: '🚀'
  }
];

const HowItWorks = () => {
  return (
    <section id="how" className="section how-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">How <span className="text-gradient">Karo Pitch</span> Works</h2>
          <p className="section-subtitle">
            A streamlined 4-step process designed to get you in front of the right investors faster.
          </p>
        </div>
        
        <div className="steps-container">
          <div className="steps-timeline"></div>
          {steps.map((step, index) => (
            <div className="step-card" key={step.id}>
              <div className="step-icon-wrapper">
                <div className="step-number">{step.id}</div>
                <div className="step-icon">{step.icon}</div>
              </div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="how-cta text-center">
          <button className="btn btn-primary btn-lg">Start Your Application</button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
