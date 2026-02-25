import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import UpholsteryServices from './components/UpholsteryServices';
import PriceList from './components/PriceList';
import ACJetGallery from './components/ACJetGallery';
import TrustBadges from './components/TrustBadges';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import ServiceAreas from './components/ServiceAreas';
import ContactBooking from './components/ContactBooking';
import WhatsAppButton from './components/WhatsAppButton';
import CallButton from './components/CallButton';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <UpholsteryServices />
          <PriceList />
          <ACJetGallery />
          <TrustBadges />
          <Reviews />
          <FAQ />
          <ServiceAreas />
          <ContactBooking />
        </main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
      </div>
    </LanguageProvider>
  );
}
