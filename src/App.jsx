import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import CardNav from './component/CardNav';
import AmbientBg from './components/AmbientBg';
import Footer from './components/Footer';
import './App.css';

const Home = lazy(() => import('./pages/Home'));
const Browse = lazy(() => import('./pages/Browse'));
const Iffk = lazy(() => import('./pages/Iffk'));
const HostelDetail = lazy(() => import('./pages/HostelDetail'));
const ListHostel = lazy(() => import('./pages/ListHostel'));
const About = lazy(() => import('./pages/About'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Datasheet = lazy(() => import('./pages/Datasheet'));
const Credits = lazy(() => import('./pages/Credits'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const navItems = [
    {
      label: 'Explore',
      bgColor: '#1a1a1a',
      textColor: '#fff',
      links: [
        { label: 'Browse Hostels', href: '/browse', ariaLabel: 'Browse hostels' },
        { label: 'IFFK Stays (Budget)', href: '/iffk', ariaLabel: 'Accommodations for IFFK' },
        { label: 'Hostel Owners', href: '/list-hostel', ariaLabel: 'List your hostel' },
        { label: 'Datasheet', href: '/datasheet', ariaLabel: 'View hostel statistics' },
        { label: 'About', href: '/about', ariaLabel: 'About Koodaram' }
      ]
    },
    {
      label: 'Legal',
      bgColor: '#1a1a1a',
      textColor: '#fff',
      links: [
        { label: 'Privacy Policy', href: '/privacy', ariaLabel: 'Privacy Policy' },
        { label: 'Terms & Conditions', href: '/terms', ariaLabel: 'Terms and Conditions' }
      ]
    },
    {
      label: 'Community',
      bgColor: '#1a1a1a',
      textColor: '#fff',
      links: [
        { label: 'GitHub', href: 'https://github.com/Koodaram-Inc/koodaram-data', ariaLabel: 'View on GitHub' },
        { label: 'Instagram', href: 'https://instagram.com/koodaram.app', ariaLabel: 'Instagram' },
        { label: 'Credits', href: '/credits', ariaLabel: 'Credits and acknowledgements' },
      ]
    }
  ];

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <AmbientBg />
        <CardNav
          items={navItems}
          baseColor="#1a1a1a"
          menuColor="#fff"
        />
        <main className="app-main">
          <Suspense
            fallback={
              <div className="route-loader">
                <div className="route-spinner" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse/:slug?" element={<Browse />} />
              <Route path="/iffk" element={<Iffk />} />
              <Route path="/hostel/:id" element={<HostelDetail />} />
              <Route path="/list-hostel" element={<ListHostel />} />
              <Route path="/about" element={<About />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/datasheet" element={<Datasheet />} />
              <Route path="/credits" element={<Credits />} />
            </Routes>
          </Suspense>
        </main>
        <Analytics />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
