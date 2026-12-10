import React from 'react';
import { ArrowUpIcon } from './Icons';
import './Footer.css';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} Chu Duc Hai · Ho Chi Minh City
        </p>

        <div className="footer-right">
          <nav className="footer-nav" aria-label="Footer">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>

          <button type="button" className="back-to-top" onClick={scrollToTop}>
            Top <ArrowUpIcon size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
