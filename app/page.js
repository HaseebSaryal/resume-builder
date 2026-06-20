import Navbar from '../components/Shared/Navbar';
import HeroSection from '../components/Landing/HeroSection';
import FeaturesSection from '../components/Landing/FeaturesSection';
import HowItWorks from '../components/Landing/HowItWorks';
import TemplateShowcase from '../components/Landing/TemplateShowcase';
import Footer from '../components/Landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <TemplateShowcase />
      <Footer />
    </main>
  );
}
