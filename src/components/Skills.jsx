import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="section-subtitle">
            Core languages, frameworks, and tools I use across coursework and personal projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-group">
              <h3 className="skill-group-title">{category.title}</h3>
              <ul className="skill-list">
                {category.items.map((item) => (
                  <li key={item} className="skill-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
