import { useState } from 'react';
import {
  Activity,
  Building2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  MapPin,
} from 'lucide-react';
import { projects } from '../data/projects';
import '../styles/Projects.css';

const PREVIEW_ICONS = {
  civiceye: MapPin,
  healthcare: Activity,
  hospitality: Building2,
};

function ProjectPreviewFallback({ project }) {
  const PreviewIcon = PREVIEW_ICONS[project.previewVariant] || Layers;
  const previewClass = project.previewVariant
    ? `project-preview--${project.previewVariant}`
    : 'project-preview--default';

  return (
    <div className={`project-preview ${previewClass}`} aria-hidden="true">
      <div className="project-preview__chrome">
        <div className="project-preview__dots">
          <span />
          <span />
          <span />
        </div>
        <span className="project-preview__url">{project.id}.app</span>
        <span className="project-preview__icon">
          <PreviewIcon size={15} />
        </span>
      </div>

      <div className="project-preview__canvas">
        <div className="project-preview__sidebar">
          <div className="project-preview__pill project-preview__pill--accent" />
          <div className="project-preview__pill" />
          <div className="project-preview__pill" />
          <div className="project-preview__pill" />
        </div>

        <div className="project-preview__main">
          <div className="project-preview__hero-row">
            <div className="project-preview__stat">
              <span className="project-preview__bar project-preview__bar--accent" />
              <span className="project-preview__bar project-preview__bar--short" />
            </div>
            <div className="project-preview__stat">
              <span className="project-preview__bar" />
              <span className="project-preview__bar project-preview__bar--short" />
            </div>
          </div>

          <div className="project-preview__panel">
            <span className="project-preview__bar project-preview__bar--mid" />
            <span className="project-preview__bar" />
            <span className="project-preview__bar project-preview__bar--short" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
  const hasStatus = Boolean(project.status && project.status.trim());

  return (
    <article className="surface-card project-card reveal">
      <div className="project-card__media">
        {showImage ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="project-card__img"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <ProjectPreviewFallback project={project} />
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          {project.category && <span className="project-card__category">{project.category}</span>}
          {hasStatus && <span className="project-card__status-pill">{project.status}</span>}
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        {project.description && <p className="project-card__description">{project.description}</p>}

        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <div className="project-card__tech" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <span key={`${project.id}-${tech}`} className="project-card__tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="project-card__footer">
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
          )}

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          )}

          {!hasGithub && !hasLive && (
            <span className="project-card__status">
              <FolderGit2 size={14} aria-hidden="true" />
              <span>Repository &amp; demo links configurable in src/data/projects.js</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">03 / Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world applications built across full-stack web engineering, REST APIs, relational
            databases, and responsive frontend design.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
