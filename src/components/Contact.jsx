import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section id="contact" className="section section--alt" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Get in touch</h2>
        </div>

        <div className="contact-card">
          <div className="contact-copy">
            <h3 className="contact-heading">Open to conversations and collaboration.</h3>
            <p className="contact-text">
              Whether you want to talk about software projects, internships, open-source ideas, or
              learning resources, feel free to reach out by email or connect on GitHub and
              LinkedIn.
            </p>
            <div className="contact-cta">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                <Mail size={16} aria-hidden="true" />
                Send an Email
              </a>
            </div>
          </div>

          <ul className="contact-links">
            <li>
              <a className="contact-link-row" href={`mailto:${profile.email}`}>
                <span className="contact-link-main">
                  <Mail size={18} className="contact-link-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-link-label">Email</span>
                    <span className="contact-link-value">{profile.email}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" aria-hidden="true" />
              </a>
            </li>

            <li>
              <a
                className="contact-link-row"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-main">
                  <Github size={18} className="contact-link-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-link-label">GitHub</span>
                    <span className="contact-link-value">github.com/Divyanshu0902</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" aria-hidden="true" />
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </li>

            <li>
              <a
                className="contact-link-row"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-main">
                  <Linkedin size={18} className="contact-link-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-link-label">LinkedIn</span>
                    <span className="contact-link-value">Divyanshu Kumar</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-link-arrow" aria-hidden="true" />
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
