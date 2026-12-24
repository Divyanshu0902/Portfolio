import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Exploring from './components/Exploring';
import Contact from './components/Contact';
import Resume from './components/Resume';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Exploring />
        <Contact />
        <Resume />
      </main>
      <Footer />
    </>
  );
}
