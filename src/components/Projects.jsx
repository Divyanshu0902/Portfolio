import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section section--surface" tabIndex={-1}>
      <div className="container">
        <div className="projects-header-row">
          <div>
            <p className="section-eyebrow">03 / Projects</p>
            <h2 className="section-title">
              Selected
              <br />
              repositories
            </h2>
          </div>
          <p className="section-subtitle">
            Four pinned projects from GitHub spanning desktop utilities, developer tooling, and
            REST backend engineering.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
