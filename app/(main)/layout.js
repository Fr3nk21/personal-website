import Nav from '../components/Nav';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

// Header and footer of the main site. Pages outside this folder, such as /dev, bring their own.
export default function MainLayout({ children }) {
  return (
    <>
      <link rel="preload" as="image" href="/videos/toyota-thumb.webp" fetchPriority="high" />
      <LoadingScreen />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
