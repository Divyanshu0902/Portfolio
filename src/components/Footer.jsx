import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          <span>{profile.name}</span>
          <span className="footer-meta">&copy; {year}</span>
        </p>

        <p className="footer-meta">
          {profile.educationShort} · {profile.institutionShort}
        </p>

        <nav className="footer-links" aria-label="Social links">
          <a
            className="footer-link"
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>

          <a
            className="footer-link"
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <ArrowUpRight size={13} aria-hidden="true" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
