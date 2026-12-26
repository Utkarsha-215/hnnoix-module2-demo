export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="index.html">
          <img className="brand-logo" src="HNNOIX%20%20Logo.png" alt="HNNOIX — India Innovates World Celebrates" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="index.html">Home</a>
          <a href="technology.html">Technology</a>
          <a href="index.html#partnerships">Research collaboration</a>
          <a href="index.html#academy">Innovation Academy</a>
          <a href="index.html#company">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-primary" href="index.html#apply">Apply now &rarr;</a>
      </div>
    </header>
  );
}
