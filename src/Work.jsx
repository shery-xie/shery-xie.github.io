import projects from '../work.json';

function Media({ project }) {
  const { video, title, poster, posterAlt, captions, captionsLanguage } = project;
  if (!video) return poster ? <img className="media" src={poster} alt={posterAlt || ''} /> : null;
  return (
    <video className="media" controls playsInline preload="metadata" src={video} poster={poster || undefined} aria-label={title}>
      {captions && <track kind="captions" src={captions} srcLang={captionsLanguage || document.documentElement.lang} />}
    </video>
  );
}

function ProjectLink({ link }) {
  if (!link?.label || !link.href?.trim() || !URL.canParse(link.href, document.baseURI)) return null;
  const url = new URL(link.href, document.baseURI);
  if (!['http:', 'https:', 'mailto:'].includes(url.protocol)) return null;
  return <a className="text-link" href={url.href}>{link.label}</a>;
}

export default function Work() {
  if (!projects.length) return <p className="empty-state work-empty">Projects will be added here.</p>;

  return (
    <div className="project-grid">
      {projects.map((project, i) => {
        const context = [project.role, project.year].filter(Boolean).join(' · ');
        return (
          <article className="project" key={i}>
            <Media project={project} />
            <div className="project-copy">
              {context && <p className="entry-period">{context}</p>}
              <h2>{project.title}</h2>
              {project.description && <p className="entry-description">{project.description}</p>}
              <ProjectLink link={project.link} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
