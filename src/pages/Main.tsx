import { useRef } from 'react';
import About from '../sections/About';
import Experience from '../sections/experience/Experience';
import Hero from '../sections/Hero';
import Nav from '../sections/Nav';
import Projects from '../sections/projects/Projects';
import Footer from '../sections/Footer';

function Main() {
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  return (
    <div className='h-full bg-surface'>
      <Nav
        refs={{
          projects: projectsRef,
          experience: experienceRef,
          about: aboutRef,
        }}
      />
      <Hero />
      <Projects ref={projectsRef} />
      <Experience ref={experienceRef} />
      <About ref={aboutRef} />
      <Footer />
    </div>
  );
}

export default Main;
