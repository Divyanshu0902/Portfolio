import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="container">
        <div className="hero-inner">
          <p className="hero-meta">
            <span>{profile.institution}</span>
            <span className="hero-meta-separator" aria-hidden="true">
              /
            </span>
            <span>B.Tech IT &rsquo;{profile.expectedGraduation.slice(-2)}</span>
          </p>

          <h1 className="hero-title">{profile.heroHeading}</h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-intro">{profile.heroIntro}</p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">
              View Projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <div className="hero-social-links">
              <a
                className="btn btn--secondary"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden="true" />
                GitHub
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>

              <a
                className="btn btn--secondary"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
