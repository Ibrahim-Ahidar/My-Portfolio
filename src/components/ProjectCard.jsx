import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { useLanguage } from '../i18n/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import ProjectMedia from './ProjectMedia.jsx';

const ProjectCard = ({ project, index }) => {
  const isReversed = index % 2 !== 0;
  const { t } = useLanguage();
  const { ref, className } = useReveal();

  const projectKey = project.translationKey || '';
  const title = projectKey ? t(`projects.${projectKey}.title`) : project.title;
  const description = projectKey
    ? t(`projects.${projectKey}.description`)
    : project.description;

  const demoHost = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.githubUrl
      ? project.githubUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : 'project';

  return (
    <div
      className={`project-card ${isReversed ? 'reversed' : ''} ${className}`}
      ref={ref}
    >
      <div className="project-content">
        <h3>{title}</h3>
        <p className="description">{description}</p>
        <div className="stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              <FaExternalLinkAlt aria-hidden="true" />
              <span>{t('projects.viewLive')}</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn secondary"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>

      <div className="mock-browser" dir="ltr">
        <div className="browser-header">
          <div className="window-dots">
            <span className="dot dot-close" />
            <span className="dot dot-minimize" />
            <span className="dot dot-maximize" />
          </div>
          <div className="browser-address">
            <span>{demoHost}</span>
          </div>
        </div>

        <ProjectMedia id={project.id} images={project.assets || []} title={title} />
      </div>
    </div>
  );
};

export default ProjectCard;
