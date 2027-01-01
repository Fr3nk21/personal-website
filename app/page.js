import HeroNew from './components/HeroNew';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import PhotoGallery from './components/PhotoGallery';
import SocialProof from './components/SocialProof';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';

export default function Page() {
  return (
    <>
      <main>
        <HeroNew />
        <Stats />
        <Services />
        <About />
        <PhotoGallery />
        <SocialProof />
        <Contact />
      </main>
      <WhatsAppButton />
    </>
  );
}
