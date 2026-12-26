export default function ResearchThemes() {
  return (
    <section className="section">
      <div className="container">
        <h2>Research themes</h2>
        <p className="section-note">The labels below describe areas of inquiry, not claims of deployment.</p>
        <div className="themes-grid">
          <article className="theme-card">
            <p className="eyebrow">/ 01</p>
            <h3>AI-native 6G architecture</h3>
            <p>Adaptive network control and where intelligence should sit in the network.</p>
          </article>
          <article className="theme-card">
            <p className="eyebrow">/ 02</p>
            <h3>AI-native radio &amp; spectrum</h3>
            <p>Learning and optimisation methods for efficient use of radio resources.</p>
          </article>
          <article className="theme-card">
            <p className="eyebrow">/ 03</p>
            <h3>Energy-efficient 6G</h3>
            <p>Demand-aware approaches to reducing network energy use.</p>
          </article>
          <article className="theme-card">
            <p className="eyebrow">/ 04</p>
            <h3>Network measurement &amp; optimisation</h3>
            <p>How measurement and self-organising network methods inform tuning.</p>
          </article>
          <article className="theme-card">
            <p className="eyebrow">/ 05</p>
            <h3>Future 6G applications</h3>
            <p>Explore connectivity requirements arising from emerging use cases.</p>
          </article>
          <article className="theme-card">
            <p className="eyebrow">/ 06</p>
            <h3>Healthcare innovation</h3>
            <p>Investigate practical applications at the intersection of sensing and connectivity.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
