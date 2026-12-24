import { ArrowUpRight, Code2, GitFork, Github, Globe, Headphones, Server, Timer } from 'lucide-react';

const projectGlyphs = {
  duoaudio: Headphones,
  momentum: Timer,
  trailo: GitFork,
  videotube: Server,
};

export default function ProjectCard({ project }) {
  const Glyph = projectGlyphs[project.id] || Code2;

  return (
    <article className="project-card">
      {project.image && (
        <div className="project-media">
          <img src={project.image} alt={`${project.title} preview`} />
        </div>
      )}

      <div className="project-meta-bar">
        <div className="project-index-group">
          <span className="project-index" aria-hidden="true">
            {project.index}
          </span>
          <span className="project-category">{project.category}</span>
        </div>

        <span className="project-glyph" aria-hidden="true">
          <Glyph size={17} strokeWidth={1.75} />
        </span>
      </div>

      <h3 className="project-title">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.title}
        </a>
      </h3>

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
          <Github size={14} aria-hidden="true" />
          GitHub Repository
          <ArrowUpRight size={14} className="project-link-arrow" aria-hidden="true" />
          <span className="visually-hidden"> for {project.title} (opens in new tab)</span>
        </a>

        {project.liveUrl && (
          <a
            className="project-link project-link--secondary"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Globe size={14} aria-hidden="true" />
            Live Site
            <ArrowUpRight size={14} className="project-link-arrow" aria-hidden="true" />
            <span className="visually-hidden"> for {project.title} (opens in new tab)</span>
          </a>
        )}
      </footer>
    </article>
  );
}
