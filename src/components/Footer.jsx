import { Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-text">
          &copy; {year} {profile.name}
        </p>

        <nav className="footer-links" aria-label="Social links">
          <a
            className="footer-link"
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={15} aria-hidden="true" />
            GitHub
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>

          <a
            className="footer-link"
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={15} aria-hidden="true" />
            LinkedIn
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
