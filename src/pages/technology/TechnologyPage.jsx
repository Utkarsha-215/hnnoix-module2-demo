import useSectionHighlight from '../../hooks/useSectionHighlight.js';
import Header from './Header.jsx';
import TechHero from './TechHero.jsx';
import ResearchThemes from './ResearchThemes.jsx';
import Process from './Process.jsx';
import CtaStrip from './CtaStrip.jsx';
import Footer from './Footer.jsx';

export default function TechnologyPage() {
  useSectionHighlight();

  return (
    <>
      <Header />
      <main>
        <TechHero />
        <ResearchThemes />
        <Process />
        <CtaStrip />
      </main>
      <Footer />
    </>
  );
}
