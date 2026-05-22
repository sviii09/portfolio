import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CurrentWork from '@/components/CurrentWork';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Leadership from '@/components/Leadership';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <About />
      <CurrentWork />
      <Experience />
      <Projects />
      <Education />
      <Leadership />
      <Certifications />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
