import useSectionHighlight from '../../hooks/useSectionHighlight.js';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import FocusStrip from './FocusStrip.jsx';
import Research from './Research.jsx';
import Academy from './Academy.jsx';
import Partnerships from './Partnerships.jsx';
import Footer from './Footer.jsx';

export default function HomePage() {
  useSectionHighlight();

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <FocusStrip />
        <Research />
        <Academy />
        <Partnerships />
      </main>
      <Footer />
    </>
  );
}
