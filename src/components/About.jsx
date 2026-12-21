import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section section--alt" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2 className="section-title">Background &amp; focus</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I am a pre-final-year <strong>B.Tech Information Technology</strong> student at{' '}
              {profile.institution}, focused on building strong fundamentals in software
              development and computer science.
            </p>
            <p>
              Most of my time goes into learning <strong>full-stack web development</strong>,
              practicing problem solving in C++, and turning ideas into working projects—from
              REST APIs and browser-based developer tools to Windows desktop utilities.
            </p>
            <p>
              Alongside core coursework and web development, I am exploring{' '}
              <strong>Edge AI</strong> and <strong>Agentic AI</strong> to understand how local
              intelligence and tool-using systems can be designed cleanly in practical software.
            </p>
          </div>

          <aside className="about-details" aria-label="Education details">
            <dl className="detail-list">
              <div className="detail-item">
                <dt className="detail-term">Degree</dt>
                <dd className="detail-value">{profile.education}</dd>
              </div>
              <div className="detail-item">
                <dt className="detail-term">Institution</dt>
                <dd className="detail-value">{profile.institution}</dd>
              </div>
              <div className="detail-item">
                <dt className="detail-term">Expected Graduation</dt>
                <dd className="detail-value">{profile.expectedGraduation}</dd>
              </div>
              <div className="detail-item">
                <dt className="detail-term">Location</dt>
                <dd className="detail-value">{profile.location}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
