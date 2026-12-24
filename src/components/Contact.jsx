import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent('Hello Divyanshu')}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = profile.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section--surface" tabIndex={-1}>
      <div className="container">
        <div className="contact-layout">
          <div>
            <p className="section-eyebrow">05 / Contact</p>
            <h2 className="contact-display">
              Let&rsquo;s build
              <br />
              something real.
            </h2>
            <p className="contact-text">
              Open to conversations about software projects, internships, open-source work, and
              learning resources. Feel free to send an email or connect on GitHub and LinkedIn.
            </p>
            <div className="contact-cta">
              <a
                className="btn btn--primary"
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send an Email
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="visually-hidden"> in Gmail (opens in new tab)</span>
              </a>

              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
            <span className="visually-hidden" aria-live="polite">
              {copied ? `Copied ${profile.email} to clipboard.` : ''}
            </span>
          </div>

          <ul className="contact-ledger">
            <li>
              <a className="contact-row" href={`mailto:${profile.email}`}>
                <span className="contact-row-main">
                  <Mail size={18} className="contact-row-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-row-label">Email</span>
                    <span className="contact-row-value">{profile.email}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-row-arrow" aria-hidden="true" />
              </a>
            </li>

            <li>
              <a
                className="contact-row"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-row-main">
                  <Github size={18} className="contact-row-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-row-label">GitHub</span>
                    <span className="contact-row-value">{profile.githubHandle}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-row-arrow" aria-hidden="true" />
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </li>

            <li>
              <a
                className="contact-row"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-row-main">
                  <Linkedin size={18} className="contact-row-icon" aria-hidden="true" />
                  <span>
                    <span className="contact-row-label">LinkedIn</span>
                    <span className="contact-row-value">{profile.name}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="contact-row-arrow" aria-hidden="true" />
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
