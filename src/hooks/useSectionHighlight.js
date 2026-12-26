import { useEffect } from 'react';

// Highlights the current section and its nav link, on click and on scroll.
export default function useSectionHighlight() {
  useEffect(() => {
    const sections = [...document.querySelectorAll('section[id], footer[id]')];
    const navLinks = [...document.querySelectorAll('.nav-links a[href*="#"]')];

    const setActiveSection = (id) => {
      sections.forEach((sec) => sec.classList.toggle('section-active', sec.id === id));
      navLinks.forEach((link) => {
        const hash = link.getAttribute('href').split('#')[1];
        link.classList.toggle('is-active', Boolean(id) && hash === id);
      });
    };

    // Highlight on click
    const handleClick = (e) => {
      const link = e.target.closest('a[href*="#"]');
      if (!link) return;
      const [filePart, hash] = link.getAttribute('href').split('#');
      const currentFile = location.pathname.split('/').pop() || 'index.html';
      if (!filePart || filePart === currentFile) {
        setActiveSection(hash);
      }
    };
    document.addEventListener('click', handleClick);

    // Highlight as you scroll through sections
    let observer;
    if ('IntersectionObserver' in window && sections.length) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActiveSection(visible.target.id);
        },
        { threshold: [0.25, 0.5] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // The page renders after load, so jump to a linked section (e.g. index.html#academy) here,
    // two frames later so the observer first sees the top of the page
    let frame;
    const [navigation] = performance.getEntriesByType('navigation');
    if (location.hash && navigation?.type === 'navigate') {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
        });
      });
    }

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', handleClick);
      observer?.disconnect();
    };
  }, []);
}
