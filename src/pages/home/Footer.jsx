export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col" id="company">
            <div className="footer-logo-box">
              <img className="brand-logo" src="HNNOIX%20%20Logo.png" alt="HNNOIX — India Innovates World Celebrates" />
            </div>
            <span className="footer-title">HNNOIX India Private Limited</span>
            <span>Gurugram, Haryana, India</span>
          </div>
          <div className="footer-col">
            <span className="footer-title">Explore</span>
            <a href="technology.html" style={{ color: 'inherit', textDecoration: 'none' }}>Technology</a>
            <a href="#partnerships" style={{ color: 'inherit', textDecoration: 'none' }}>IP partnerships</a>
            <a href="#partnerships" style={{ color: 'inherit', textDecoration: 'none' }}>Research collaboration</a>
            <a href="#academy" style={{ color: 'inherit', textDecoration: 'none' }}>Innovation Academy</a>
          </div>
          <div className="footer-col">
            <span className="footer-title">Company</span>
            <a href="#company" style={{ color: 'inherit', textDecoration: 'none' }}>About HNNOIX</a>
            <a href="#company" style={{ color: 'inherit', textDecoration: 'none' }}>Founder profile</a>
            <a href="#company" style={{ color: 'inherit', textDecoration: 'none' }}>Awards &amp; achievements</a>
            <a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a>
          </div>
          <div className="footer-col">
            <span className="footer-title">Resources</span>
            <a href="#apply" style={{ color: 'inherit', textDecoration: 'none' }}>Track application</a>
            <a href="#apply" style={{ color: 'inherit', textDecoration: 'none' }}>Staff portal</a>
            <span>Privacy &middot; Terms &middot; Refunds</span>
            <a href="mailto:admissions@hnnoix.org" style={{ color: 'inherit', textDecoration: 'none' }}>admissions@hnnoix.org</a>
          </div>
        </div>
        <div className="footer-bottom">&copy; HNNOIX India Private Limited</div>
      </div>
    </footer>
  );
}
