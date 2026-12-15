import About from '../sections/About';
import Experience from '../sections/experience/Experience';
import Footer from '../sections/Footer';
import Hero from '../sections/Hero';
import Projects from '../sections/projects/Projects';

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Footer />
    </>
  );
}

export default Home;
