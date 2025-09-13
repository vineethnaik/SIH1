import React, { useState } from 'react';
import './Navbar.css';
import A11yControls from './A11yControls';
import { useLanguage } from '../context/LanguageContext';
import { useTranslation } from '../useTranslation';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' }
];

const Navbar = () => {
  const { language, changeLanguage } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];
  const t = useTranslation();

  return (
    <nav className="navbar">
      <div className="brand-cluster">
        <img
          src={process.env.PUBLIC_URL + '/ashok-emblem.svg'}
          alt="State Emblem of India with Satyameva Jayate"
          title="State Emblem of India"
          className="emblem"
        />
        <span className="brand-separator" aria-hidden="true" />
        <div className="brand-icon-name">
          <div className="brand-row">
            <span className="water-icon" aria-hidden="true">💧</span>
            <span className="brand-name">Jalraksha</span>
          </div>
          <div className="brand-sub">Ministry of Jal Shakti</div>
        </div>
      </div>
      <div className="nav-center">
        <ul className="nav-links">
          <li><a href="#" className="active">{t('home')}</a></li>
          <li><a href="#">{t('calculator')}</a></li>
          <li><a href="#">{t('recharge')}</a></li>
          <li><a href="#">{t('information')}</a></li>
          <li><a href="#">{t('contact')}</a></li>
        </ul>
      </div>
      <div className="nav-right">
        <A11yControls />
        <div className="lang-select" style={{ position: 'relative' }}>
          <button className="btn lang" onClick={() => setLangOpen(o => !o)} aria-haspopup="listbox" aria-expanded={langOpen}>
            🌐 {currentLang.label} ▾
          </button>
          {langOpen && (
            <ul className="lang-dropdown" role="listbox" style={{ position: 'absolute', right: 0, top: '110%', background: '#fff', border: '1px solid #d1d5db', borderRadius: '0.9rem', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', minWidth: 120, zIndex: 100 }}>
              {LANGUAGES.map(l => (
                <li key={l.code} role="option" aria-selected={l.code === language}>
                  <button
                    className="lang-option"
                    style={{
                      background: l.code === language ? '#e8f3ff' : 'transparent',
                      color: '#0b3b32',
                      width: '100%',
                      padding: '10px 16px',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontWeight: l.code === language ? 600 : 400
                    }}
                    onClick={() => { changeLanguage(l.code); setLangOpen(false); }}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
