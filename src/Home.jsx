export default function Home({ intro }) {
  return (
    <section className="shell hero">
      <div className="page-heading">
        <p className="eyebrow">Shery Xie / Video Editor</p>
        <h1>Stories, cut with intention.</h1>
        <p className="intro">{intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#/work">View work</a>
          <a className="button button-secondary" href="#/resume">View résumé</a>
        </div>
      </div>
      <figure className="reel">
        <div className="timeline-art" aria-hidden="true">
          <div className="timeline-screen">
            <span className="screen-crop"></span>
            <span className="screen-crosshair"></span>
          </div>
          <div className="timeline-tracks">
            <span className="track track-video"></span>
            <span className="track track-cut"></span>
            <span className="track track-audio"></span>
            <span className="playhead"></span>
          </div>
        </div>
      </figure>
    </section>
  );
}
