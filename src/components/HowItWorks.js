import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Assess Feasibility',
    desc: 'Use our calculator to determine if your location is suitable for rainwater harvesting',
  },
  {
    number: '02',
    title: 'Choose Structure',
    desc: 'Select the appropriate recharge structure based on your space and requirements',
  },
  {
    number: '03',
    title: 'Implementation',
    desc: 'Get expert guidance and support for construction and maintenance',
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2 className="hiw-title">How It Works</h2>
      <div className="hiw-steps">
        {steps.map((step, i) => (
          <div className="hiw-card" key={i}>
            <div className="hiw-number">{step.number}</div>
            <div className="hiw-step-title">{step.title}</div>
            <div className="hiw-step-desc">{step.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
