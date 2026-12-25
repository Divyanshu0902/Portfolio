import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section section--surface section--about" tabIndex={-1}>
      <div className="container">
        <div className="about-layout">
          <div>
            <p className="section-eyebrow">01 / About</p>
            <h2 className="section-title">
              Background
              <br />
              & focus
            </h2>
          </div>

          <div className="about-content">
            <div className="about-copy">
              <p>
                I&rsquo;m a pre-final-year <strong>B.Tech IT</strong> undergraduate at{' '}
                {profile.institution}, focused on developing strong foundations in software
                engineering and computer science.
              </p>
              <p>
                I enjoy building practical applications across web and desktop platforms, working
                with <strong>JavaScript, Python and C++</strong>. My project experience includes
                REST APIs, developer tools and Windows desktop utilities.
              </p>
              <p>
                Alongside strengthening my data structures and algorithms skills, I&rsquo;m
                exploring <strong>Edge AI</strong> and <strong>Agentic AI</strong>, with an
                interest in applying emerging technologies to practical software solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-strip">
        <dl className="container about-facts" aria-label="Education details">
          <div className="about-fact">
            <dt className="about-fact-label">Degree</dt>
            <dd className="about-fact-value">{profile.education}</dd>
          </div>
          <div className="about-fact">
            <dt className="about-fact-label">Institution</dt>
            <dd className="about-fact-value">{profile.institution}</dd>
          </div>
          <div className="about-fact">
            <dt className="about-fact-label">Expected Graduation</dt>
            <dd className="about-fact-value">{profile.expectedGraduation}</dd>
          </div>
          <div className="about-fact">
            <dt className="about-fact-label">Location</dt>
            <dd className="about-fact-value">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
