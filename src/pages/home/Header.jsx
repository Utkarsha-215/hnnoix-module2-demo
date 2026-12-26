export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="#top">
          <img className="brand-logo" src="HNNOIX%20%20Logo.png" alt="HNNOIX — India Innovates World Celebrates" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="index.html">Home</a>
          <a href="technology.html">Technology</a>
          <a href="#partnerships">Research collaboration</a>
          <a href="#academy">Innovation Academy</a>
          <a href="#company">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-primary" href="#apply">Apply now &rarr;</a>
      </div>
    </header>
  );
}
