import sections from '../resume.json';

const headings = {
  education: 'Education',
  work: 'Work experience',
};

function Entry({ entry }) {
  const context = [entry.organization, entry.location].filter(Boolean).join(' · ');
  return (
    <article className="resume-entry">
      {entry.period && <p className="entry-period">{entry.period}</p>}
      <h3>{entry.title}</h3>
      {context && <p className="entry-context">{context}</p>}
      {entry.description && <p className="entry-description">{entry.description}</p>}
      {!!entry.highlights?.length && (
        <ul className="highlights">
          {entry.highlights.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
    </article>
  );
}

export default function Resume() {
  return Object.entries(sections).map(([key, entries]) => {
    const heading = headings[key] ?? key.replace(/[-_]+/g, ' ').replace(/^./, c => c.toUpperCase());
    return (
      <section key={key} className="resume-section">
        <h2>{heading}</h2>
        <div className="section-content">
          {!entries.length && (
            <p className="empty-state">
              {key === 'work' ? 'Work experience' : key === 'education' ? 'Education details' : 'Details'} will be added here.
            </p>
          )}
          {entries.map((entry, i) => <Entry key={i} entry={entry} />)}
        </div>
      </section>
    );
  });
}
