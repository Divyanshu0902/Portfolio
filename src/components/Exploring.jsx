import { exploringInterests } from '../data/exploring';

export default function Exploring() {
  return (
    <section id="exploring" className="section" tabIndex={-1}>
      <div className="container">
        <div className="exploring-header-row">
          <div>
            <p className="section-eyebrow">04 / Currently Exploring</p>
            <h2 className="section-title">
              Active learning
              <br />
              directions
            </h2>
          </div>
          <p className="section-subtitle">
            Areas I am actively studying and experimenting with as an undergraduate—framed as
            ongoing learning rather than established expertise.
          </p>
        </div>

        <ol className="exploring-grid">
          {exploringInterests.map((interest, idx) => (
            <li key={interest.id} className="exploring-item">
              <span className="exploring-index" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="exploring-title">{interest.title}</h3>
              <p className="exploring-description">{interest.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
