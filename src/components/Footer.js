import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-col footer-brand">
          <div className="footer-logo-row">
            <img src={process.env.PUBLIC_URL + '/ashok-emblem.svg'} alt="State Emblem" className="footer-logo" />
            <span className="footer-brand-title">Jalraksha</span>
          </div>
          <div className="footer-desc">
            A Government of India initiative by Ministry of Jal Shakti and Central Ground Water Board for groundwater conservation and rooftop rainwater harvesting.
          </div>
          <div className="footer-cgwb-row">
            <img src={process.env.PUBLIC_URL + '/ashok-emblem.svg'} alt="State Emblem" className="footer-logo-sm" />
            <span className="footer-cgwb-title">Central Ground Water Board<br/>Ministry of Jal Shakti</span>
          </div>
        </div>
        <div className="footer-col footer-links">
          <div className="footer-col-title">Quick Links</div>
          <a href="#">Home</a>
          <a href="#">Calculator</a>
          <a href="#">Recharge Structures</a>
          <a href="#">Information</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-col footer-links">
          <div className="footer-col-title">Policies</div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Accessibility Statement</a>
        </div>
        <div className="footer-col footer-contact">
          <div className="footer-col-title">Contact</div>
          <div>Central Ground Water Board<br/>Ministry of Jal Shakti<br/>Government of India</div>
          <div>Email: info@jalraksha.gov.in</div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2024 Ministry of Jal Shakti, Government of India. All rights reserved.</div>
        <div className="footer-bottom-links">
          <span>NIC</span>
          <span>•</span>
          <span>Digital India</span>
          <span>•</span>
          <span>Last updated: December 2024</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
