import React, { lazy, Suspense } from 'react';

const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
  const navStyles = {
    position: 'sticky',
    top: 0,
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e9ecef',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000
  };

  const navLinksStyles = {
    display: 'flex',
    gap: '20px',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const loadingStyles = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#6c757d',
    fontFamily: 'sans-serif'
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Roboto, sans-serif", color: '#212529', margin: 0 }}>
      <nav style={navStyles}>
        <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#007bff' }}>Portfolio</span>
        <ul style={navLinksStyles}>
          <li><a href="#about" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>About</a></li>
          <li><a href="#projects" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Projects</a></li>
          <li><a href="#skills" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Skills</a></li>
          <li><a href="#resume" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Resume</a></li>
          <li><a href="#contact" style={{ textDecoration: 'none', color: '#495057', fontWeight: '500' }}>Contact</a></li>
        </ul>
      </nav>

      <Suspense fallback={<div style={loadingStyles}>Loading viewport elements...</div>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      <footer style={{ backgroundColor: '#343a40', color: '#ffffff', padding: '30px 20px', textAlign: 'center', fontSize: '14px' }}>
        <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} Mandar Rane. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;