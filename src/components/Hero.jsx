import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export default function Hero() {
  const repoCount = String(projects.length).padStart(2, '0');

  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="section-eyebrow">{profile.title}</p>

            <h1 className="hero-title">
              {profile.heroHeadingLines.map((line) => (
                <span key={line} className="hero-title-line">
                  {line}
                </span>
              ))}
            </h1>

            <div className="hero-intro-row">
              <span className="hero-slash" aria-hidden="true" />
              <p className="hero-intro">{profile.heroIntro}</p>
            </div>

            <div className="hero-actions">
              <a className="btn btn--primary" href="#projects">
                View Projects
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <div className="hero-social-links">
                <a
                  className="btn btn--secondary"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>

                <a
                  className="btn btn--secondary"
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <aside
            className="hero-side"
            aria-label="Profile portrait"
            data-slot="profile-media"
          >
            {profile.avatarUrl ? (
              <figure className="portrait-panel frame-brackets">
                <div className="portrait-media">
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.name} standing by the river in Kolkata`}
                    width="720"
                    height="720"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption className="portrait-caption">
                  <span>Kolkata, IN</span>
                  <span className="portrait-caption-accent">
                    {profile.educationShort} &rsquo;{profile.expectedGraduation.slice(-2)}
                  </span>
                </figcaption>
              </figure>
            ) : (
              <div className="dossier-panel frame-brackets">
                <div className="dossier-header">
                  <span>Profile.Spec</span>
                  <span className="dossier-tag">V1.0</span>
                </div>

                <dl className="dossier-list">
                  <div className="dossier-row">
                    <dt className="dossier-term">Name</dt>
                    <dd className="dossier-value">{profile.name}</dd>
                  </div>
                  <div className="dossier-row">
                    <dt className="dossier-term">Degree</dt>
                    <dd className="dossier-value">{profile.educationShort}</dd>
                  </div>
                  <div className="dossier-row">
                    <dt className="dossier-term">Institute</dt>
                    <dd className="dossier-value">{profile.institutionShort}</dd>
                  </div>
                  <div className="dossier-row">
                    <dt className="dossier-term">Graduation</dt>
                    <dd className="dossier-value">{profile.expectedGraduation}</dd>
                  </div>
                  <div className="dossier-row">
                    <dt className="dossier-term">Location</dt>
                    <dd className="dossier-value">{profile.location}</dd>
                  </div>
                  <div className="dossier-row">
                    <dt className="dossier-term">Interests</dt>
                    <dd className="dossier-value">{profile.focusSummary}</dd>
                  </div>
                </dl>

                <div className="dossier-footer">
                  <span>Pinned Repositories</span>
                  <span className="dossier-footer-accent">{repoCount}</span>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip-inner">
          <div className="hero-facts">
            <div className="hero-fact">
              <span className="hero-fact-value">{profile.expectedGraduation}</span>
              <span className="hero-fact-label">Expected Grad</span>
            </div>
            <div className="hero-fact">
              <span className="hero-fact-value">{repoCount}</span>
              <span className="hero-fact-label">Pinned Projects</span>
            </div>
            <div className="hero-fact">
              <span className="hero-fact-value">B.Tech</span>
              <span className="hero-fact-label">Information Tech</span>
            </div>
          </div>

          <p className="hero-flow" aria-label="Core focus areas">
            <span className="hero-flow-line" aria-hidden="true" />
            <span>Software</span>
            <span className="hero-flow-arrow" aria-hidden="true">→</span>
            <span>Full-Stack</span>
            <span className="hero-flow-arrow" aria-hidden="true">→</span>
            <span>Edge &amp; Agentic AI</span>
          </p>
        </div>
      </div>
    </section>
  );
}
