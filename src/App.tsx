import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FieldNotesPage } from './pages/FieldNotesPage';
import { HomePage } from './pages/HomePage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { JournalPage } from './pages/JournalPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PrintDetailPage } from './pages/PrintDetailPage';
import { PrintShopPage } from './pages/PrintShopPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<JournalArticlePage />} />
          <Route path="/field-notes" element={<FieldNotesPage />} />
          <Route path="/prints" element={<PrintShopPage />} />
          <Route path="/prints/:id" element={<PrintDetailPage />} />
          <Route path="/print-shop" element={<PrintShopPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
