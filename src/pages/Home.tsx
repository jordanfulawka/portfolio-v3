import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useRefs } from '../contexts/RefProvider';
import About from '../sections/About';
import Experience from '../sections/experience/Experience';
import Footer from '../sections/Footer';
import Hero from '../sections/Hero';
import Projects from '../sections/projects/Projects';

type SectionKey = 'projects' | 'experience' | 'about';

function Home() {
  const refs = useRefs();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = (location.state as { scrollTo?: SectionKey } | null)
      ?.scrollTo;
    if (!target) return;
    refs[target].current?.scrollIntoView({ behavior: 'smooth' });
    navigate('.', { replace: true, state: null });
  }, [location, refs, navigate]);

  return (
    <>
      <Hero />
      <Projects ref={refs['projects']} />
      <Experience ref={refs['experience']} />
      <About ref={refs['about']} />
      <Footer />
    </>
  );
}

export default Home;
