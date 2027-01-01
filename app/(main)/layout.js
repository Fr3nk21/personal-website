import Nav from '../components/Nav';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://francescobugugnoli.com/#person',
  name: 'Francesco Bugugnoli',
  jobTitle: 'Videographer & Photographer',
  description: 'Italian-born videographer and photographer based in Richmond, Melbourne.',
  url: 'https://francescobugugnoli.com/',
  telephone: '+61476278891',
  email: 'hello@francescobugugnoli.com',
  sameAs: ['https://www.instagram.com/francesco_bugugnoli/'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Richmond',
    addressRegion: 'VIC',
    postalCode: '3121',
    addressCountry: 'AU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -37.8199,
    longitude: 144.9834,
  },
  areaServed: [
    'Richmond',
    'Fitzroy',
    'Collingwood',
    'South Yarra',
    'Carlton',
    'Northcote',
    'Brunswick',
    'Melbourne CBD',
    'Victoria',
  ],
};

// Header and footer of the main site. Pages outside this folder, such as /dev, bring their own.
export default function MainLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <link rel="preload" as="image" href="/videos/toyota-thumb.webp" fetchPriority="high" />
      <LoadingScreen />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
