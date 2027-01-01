import Nav from '../components/Nav';
import Footer from '../components/Footer';

// Header and footer of the main site. Pages outside this folder, such as /dev, bring their own.
export default function MainLayout({ children }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
