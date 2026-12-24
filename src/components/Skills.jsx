import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section" tabIndex={-1}>
      <div className="container">
        <div className="skills-header-row">
          <div>
            <p className="section-eyebrow">02 / Skills</p>
            <h2 className="section-title">
              Tools &amp;
              <br />
              technologies
            </h2>
          </div>
          <p className="section-subtitle">
            Core languages, frameworks, and tools I work with across coursework and personal
            software projects.
          </p>
        </div>

        <ul className="skills-matrix">
          {skillCategories.map((category, idx) => (
            <li key={category.id} className="skill-row">
              <span className="skill-row-index" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="skill-row-title">{category.title}</h3>
              <ul className="skill-row-items">
                {category.items.map((item) => (
                  <li key={item} className="skill-token">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
