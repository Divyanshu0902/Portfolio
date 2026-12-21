import { exploringInterests } from '../data/exploring';

export default function Exploring() {
  return (
    <section id="exploring" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Currently Exploring</span>
          <h2 className="section-title">What I&rsquo;m learning next</h2>
          <p className="section-subtitle">
            Areas I am actively studying and experimenting with as an undergraduate—not claims of
            seniority, just where my curiosity is focused right now.
          </p>
        </div>

        <ul className="exploring-grid">
          {exploringInterests.map((interest) => (
            <li key={interest.id} className="exploring-item">
              <h3 className="exploring-title">{interest.title}</h3>
              <p className="exploring-description">{interest.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
