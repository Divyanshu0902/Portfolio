import { ArrowUpRight, Github, Globe } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <header className="project-header">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.title}
          </a>
        </h3>
      </header>

      <p className="project-description">{project.description}</p>

      <ul className="project-tags" aria-label={`Technologies used in ${project.title}`}>
        {project.tags.map((tag) => (
          <li key={tag} className="project-tag">
            {tag}
          </li>
        ))}
      </ul>

      <footer className="project-footer">
        <a
          className="project-link"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={15} aria-hidden="true" />
          GitHub Repository
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="visually-hidden"> for {project.title} (opens in new tab)</span>
        </a>

        {project.liveUrl && (
          <a
            className="project-link project-link--muted"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Globe size={15} aria-hidden="true" />
            Project Website
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="visually-hidden"> for {project.title} (opens in new tab)</span>
          </a>
        )}
      </footer>
    </article>
  );
}
