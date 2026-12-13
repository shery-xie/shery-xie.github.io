import { useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './Home';
import Resume from './Resume';
import Work from './Work';
import Recipes from './Recipes';
import '../assets/site.css';

const pages = {
  '#/': {
    label: 'Home', Page: Home,
    intro: 'A portfolio focused on video editing and the choices that shape a story on screen.',
  },
  '#/resume': {
    label: 'Résumé', Page: Resume, title: 'Résumé', eyebrow: 'Shery Xie',
    intro: 'Education, professional experience and skills.',
  },
  '#/work': {
    label: 'Work', Page: Work, title: 'Selected work', eyebrow: 'Video Editing Portfolio',
    intro: 'Editing projects, with a closer look at the role and approach behind each cut.',
  },
  '#/recipes': { label: 'Recipes', Page: Recipes, title: 'Family recipes' },
};

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function getPage() {
  return pages[window.location.hash] ?? pages['#/'];
}

function App() {
  const current = useSyncExternalStore(subscribe, getPage);
  const { Page, title, eyebrow, intro } = current;

  return (
    <>
      <title>{`${title ?? 'Video Editing'} | Shery Xie`}</title>
      <meta name="description" content={intro ?? title} />
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#/">Shery Xie</a>
          <nav className="site-nav" aria-label="Main navigation">
            {Object.entries(pages).map(([href, page]) => (
              <a key={href} className="nav-link" href={href} aria-current={page === current ? 'page' : undefined}>
                {page.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" className={title ? 'shell interior' : undefined}>
        {title && Page !== Recipes && (
          <div className="page-heading">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {intro && <p className="intro">{intro}</p>}
          </div>
        )}
        <Page intro={intro} />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-identity">
            <p className="footer-name">Shery Xie</p>
            <p className="muted">{Page === Recipes ? title : 'Video editing portfolio'}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
