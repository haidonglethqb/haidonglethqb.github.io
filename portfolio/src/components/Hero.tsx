import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, CopyIcon, CheckIcon } from './Icons';
import './Hero.css';

const EMAIL = 'haidonglethqb@gmail.com';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-accent" aria-hidden="true" />
            <span>Ho Chi Minh City · Software &amp; QA Engineer</span>
          </div>

          <h1 className="hero-name">Chu Duc Hai</h1>

          <p className="hero-summary">
            Engineer at <strong>HR Cloud</strong> focused on full-stack web applications,
            automated testing, edge IoT systems, and AWS cloud deployment pipelines.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Selected Work
            </a>
            <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              {copied ? 'Copied Email' : EMAIL}
            </button>
            <a
              href="https://github.com/haidonglethqb"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              GitHub <ArrowUpRightIcon size={15} />
            </a>
          </div>

          <div className="hero-meta-grid">
            <div>
              <span className="hero-meta-label">Current Role</span>
              <span className="hero-meta-value">HR Cloud</span>
              <span className="hero-meta-note">Full-stack &amp; QA Automation</span>
            </div>
            <div>
              <span className="hero-meta-label">Education</span>
              <span className="hero-meta-value">UIT — VNUHCM</span>
              <span className="hero-meta-note">Information Technology · GPA 4.0/4.0</span>
            </div>
            <div>
              <span className="hero-meta-label">Core Focus</span>
              <span className="hero-meta-value">Web · Cloud · Edge IoT</span>
              <span className="hero-meta-note">TypeScript, C#, Python, AWS EKS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
