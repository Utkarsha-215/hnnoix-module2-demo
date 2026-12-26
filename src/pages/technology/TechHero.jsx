export default function TechHero() {
  return (
    <section className="tech-hero">
      <div className="container tech-hero-grid">
        <div className="tech-hero-copy">
          <p className="eyebrow">01 / Technology</p>
          <h1>Research for AI-native networks</h1>
          <p className="tech-lead">We investigate how future communications systems can adapt to changing conditions, make better use of spectrum and run more efficiently.</p>
          <a className="btn btn-primary" href="#discuss">Discuss research &rarr;</a>
        </div>

        <aside className="index-card" aria-label="Research index">
          <span className="index-eyebrow">HNNOIX / 01</span>
          <h2>Research index</h2>
          <div className="index-divider"></div>
          <div className="index-row"><span className="index-num">01</span><span>AI-native architecture</span></div>
          <div className="index-divider"></div>
          <div className="index-row"><span className="index-num">02</span><span>Radio and spectrum</span></div>
          <div className="index-divider"></div>
          <div className="index-row"><span className="index-num">03</span><span>Network efficiency</span></div>
          <div className="index-divider"></div>
          <div className="index-row"><span className="index-num">04</span><span>Connected applications</span></div>
        </aside>
      </div>
    </section>
  );
}
