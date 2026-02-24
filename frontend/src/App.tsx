import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import UpholsteryServices from './components/UpholsteryServices';
import PriceList from './components/PriceList';
import ACJetGallery from './components/ACJetGallery';
import TrustBadges from './components/TrustBadges';
import ServiceAreas from './components/ServiceAreas';
import ContactBooking from './components/ContactBooking';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <UpholsteryServices />
        <PriceList />
        <ACJetGallery />
        <TrustBadges />
        <ServiceAreas />
        <ContactBooking />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
