function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function appendText(parent, tag, className, value) {
  if (value) parent.append(element(tag, className, value));
}

function link(label, href, className) {
  const node = element('a', className, label);
  node.href = href;
  return node;
}

function appendLink(parent, data, className) {
  if (!data?.label || !data.href?.trim()) return;

  const url = new URL(data.href, document.baseURI);
  if (['http:', 'https:', 'mailto:'].includes(url.protocol)) {
    parent.append(link(data.label, url.href, className));
  }
}

function renderMedia(data) {
  if (data.video) {
    const video = element('video', 'media');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = data.video;
    video.setAttribute('aria-label', data.title);
    if (data.poster) video.poster = data.poster;
    if (data.captions) {
      const track = element('track');
      track.kind = 'captions';
      track.src = data.captions;
      track.srclang = data.captionsLanguage || document.documentElement.lang;
      video.append(track);
    }
    return video;
  }

  if (data.poster) {
    const image = element('img', 'media');
    image.src = data.poster;
    image.alt = data.posterAlt || '';
    return image;
  }

  return null;
}

function resumeSection(title, entries, empty) {
  const section = element('section', 'resume-section');
  appendText(section, 'h2', '', title);
  const details = element('div', 'section-content');

  if (!entries.length) appendText(details, 'p', 'empty-state', empty);

  for (const entry of entries) {
    const article = element('article', 'resume-entry');
    appendText(article, 'p', 'entry-period', entry.period);
    appendText(article, 'h3', '', entry.title);
    const context = [entry.organization, entry.location].filter(Boolean).join(' · ');
    appendText(article, 'p', 'entry-context', context);
    appendText(article, 'p', 'entry-description', entry.description);

    if (entry.highlights?.length) {
      const list = element('ul', 'highlights');
      for (const highlight of entry.highlights) list.append(element('li', '', highlight));
      article.append(list);
    }

    details.append(article);
  }

  section.append(details);
  return section;
}

const resumeSections = {
  education: { title: 'Education', empty: 'Education details will be added here.' },
  work: { title: 'Work experience', empty: 'Work experience will be added here.' },
};

function renderResume(container, sections) {
  for (const [key, entries] of Object.entries(sections)) {
    const section = resumeSections[key];
    const title = section?.title || key.replace(/[-_]+/g, ' ').replace(/^./, letter => letter.toUpperCase());
    container.append(resumeSection(title, entries, section?.empty || 'Details will be added here.'));
  }
}

function renderWork(container, projects) {
  if (!projects.length) {
    appendText(container, 'p', 'empty-state work-empty', 'Projects will be added here.');
    return;
  }

  const grid = element('div', 'project-grid');
  for (const project of projects) {
    const article = element('article', 'project');
    const media = renderMedia(project);
    if (media) article.append(media);

    const copy = element('div', 'project-copy');
    appendText(copy, 'p', 'entry-period', [project.role, project.year].filter(Boolean).join(' · '));
    appendText(copy, 'h2', '', project.title);
    appendText(copy, 'p', 'entry-description', project.description);
    appendLink(copy, project.link, 'text-link');
    article.append(copy);
    grid.append(article);
  }
  container.append(grid);
}

const renderers = {
  'resume.json': renderResume,
  'work.json': renderWork,
};

async function loadEntries() {
  const container = document.querySelector('[data-source]');
  const source = container.dataset.source;

  try {
    const response = await fetch(source, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    renderers[source](container, await response.json());
  } catch (error) {
    console.error('Unable to load ' + source, error);
    container.replaceChildren(element('p', 'load-error', 'Unable to load these entries.'));
  }
}

loadEntries();
