import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Certifications from './components/Certifications';
import Clients from './components/Clients';
import Gallery from './components/Gallery';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Certifications />
      <Clients />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
