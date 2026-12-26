export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">India-based deep-tech innovation</p>
          <h1>Research for the next generation of connectivity</h1>
          <p className="hero-lead">HNNOIX brings next-generation networks, artificial intelligence and intellectual property together to move engineering ideas toward practical use.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#technology">Explore our technology &rarr;</a>
            <a className="btn btn-secondary" href="#academy">Explore the Academy</a>
          </div>
        </div>

        <div className="research-map" aria-label="Conceptual diagram of AI-native networks">
          <div className="map-grid-v"></div>
          <div className="map-grid-h"></div>
          <div className="map-header">
            <span>HNNOIX / RESEARCH MAP</span>
            <span>FIG. 01</span>
          </div>
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
          <div className="ring ring-4"></div>
          <span className="map-label" style={{ left: '5%', top: '22%' }}>01 / RADIO &amp; SPECTRUM</span>
          <span className="map-label" style={{ right: '5%', top: '22%' }}>02 / EDGE INTELLIGENCE</span>
          <span className="map-label" style={{ right: '5%', bottom: '22%' }}>03 / ADAPTIVE NETWORKS</span>
          <span className="map-label" style={{ left: '5%', bottom: '22%' }}>04 / ENERGY EFFICIENCY</span>
          <div className="map-footer">Conceptual diagram &middot; AI-native networks</div>
        </div>
      </div>
    </section>
  );
}
