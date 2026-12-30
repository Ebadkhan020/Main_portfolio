import { useEffect, useState } from 'react';
import { usePath, track } from './lib.js';
import Layout from './components/Layout.jsx';
import Intro from './components/Intro.jsx';
import Link from './components/Link.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Skills from './pages/Skills.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './admin/Admin.jsx';

const sectionPaths = {
  '/about': 'about',
  '/skills': 'skills',
  '/projects': 'projects',
  '/contact': 'contact'
};

const seenIntro = () => { try { return sessionStorage.getItem('intro') === '1'; } catch { return false; } };

export default function App() {
  const path = usePath().replace(/(.)\/+$/, '$1');
  const [intro, setIntro] = useState(() => !seenIntro());
  const isAdminPage = path === '/admin';
  const projectId = path.match(/^\/projects\/([a-f0-9]{24})$/i)?.[1];
  const isPortfolioPage = path === '/' || Boolean(sectionPaths[path]);

  useEffect(() => {
    if (isPortfolioPage) track(path === '/' ? '/' : `/#${sectionPaths[path]}`);
  }, [isPortfolioPage, path]);
  useEffect(() => {
    const legacySection = sectionPaths[path];
    if (legacySection) window.history.replaceState({}, '', `/#${legacySection}`);
    if (intro) return;
    const section = legacySection || (path === '/' ? window.location.hash.slice(1) : '');
    if (section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView());
  }, [path, intro]);

  if (isAdminPage) return <Admin />;
  if (intro) return <Intro onDone={() => { try { sessionStorage.setItem('intro', '1'); } catch {} setIntro(false); }} />;

  return (
    <Layout path={path}>
      {isPortfolioPage ? (
        <>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </>
      ) : projectId ? <ProjectDetail key={projectId} id={projectId} /> : (
        <section className="section"><h1 className="title">404</h1><p>Page not found. <Link to="/">Go home</Link></p></section>
      )}
    </Layout>
  );
}
