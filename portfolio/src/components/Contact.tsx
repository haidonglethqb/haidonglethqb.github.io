import React, { useState } from 'react';
import {
  EmailIcon,
  PhoneIcon,
  LocationIcon,
  GithubIcon,
  CopyIcon,
  CheckIcon,
} from './Icons';
import './Contact.css';

const EMAIL = 'haidonglethqb@gmail.com';

const Contact: React.FC = () => {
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
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-top">
            <div>
              <span className="section-eyebrow">05 / Contact</span>
              <h2 className="section-title">Get in Touch</h2>
              <p className="contact-lead">
                Reach out by email for engineering collaborations, technical discussions, or project inquiries.
              </p>
            </div>

            <div className="contact-actions">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                <EmailIcon size={16} /> Send Email
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                {copied ? 'Copied' : 'Copy Address'}
              </button>
            </div>
          </div>

          <div className="contact-grid">
            <a href={`mailto:${EMAIL}`} className="contact-tile">
              <span className="contact-tile-icon">
                <EmailIcon size={18} />
              </span>
              <div>
                <span className="contact-tile-label">Email</span>
                <span className="contact-tile-value">{EMAIL}</span>
              </div>
            </a>

            <a href="tel:+84869932636" className="contact-tile">
              <span className="contact-tile-icon">
                <PhoneIcon size={18} />
              </span>
              <div>
                <span className="contact-tile-label">Phone</span>
                <span className="contact-tile-value">0869 932 636</span>
              </div>
            </a>

            <div className="contact-tile">
              <span className="contact-tile-icon">
                <LocationIcon size={18} />
              </span>
              <div>
                <span className="contact-tile-label">Location</span>
                <span className="contact-tile-value">Ho Chi Minh City, Vietnam</span>
              </div>
            </div>

            <a
              href="https://github.com/haidonglethqb"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-tile"
            >
              <span className="contact-tile-icon">
                <GithubIcon size={18} />
              </span>
              <div>
                <span className="contact-tile-label">GitHub</span>
                <span className="contact-tile-value">github.com/haidonglethqb</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
