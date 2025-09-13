import React from 'react';
import IndiaMap from './IndiaMap';
import './Hero.css';
import KeyStatistics from './KeyStatistics';
import FeasibilityCheck from './FeasibilityCheck';

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Jalraksha — Capture Your Rain</h1>
          <p className="subtitle">Empowering communities to conserve groundwater</p>
          <div className="hero-actions">
            <a href="#feasibility-heading" className="btn primary">📋 Check Feasibility</a>
            <button className="btn secondary">👥 Request On-Site Assessment</button>
          </div>
          <div className="floating-dots" aria-hidden="true" />
        </div>
        <div className="hero-side">
          <IndiaMap />
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
            <path className="wave-path" d="M0,30 C360,60 1080,0 1440,30 L1440,54 L0,54 Z" />
          </svg>
        </div>
      </section>
      <KeyStatistics />
      <FeasibilityCheck />
    </>
  );
};

export default Hero;
