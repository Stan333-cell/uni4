import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustTicker from './components/TrustTicker';
import NicheSelector from './components/NicheSelector';
import CaseStudies from './components/CaseStudies';
import MedicalDifference from './components/MedicalDifference';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import FounderNote from './components/FounderNote';
import ConversionSection from './components/ConversionSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F9FAF8]">
      <Navbar />
      <Hero />
      <TrustTicker />
      <NicheSelector />
      <MedicalDifference />
      <CaseStudies />
      <ProcessTimeline />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
