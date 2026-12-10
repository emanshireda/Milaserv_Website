import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import CustomerServicePage from './pages/CustomerServicePage';
import InsuranceAdministrationPage from './pages/InsuranceAdministrationPage';
import CrmLoyaltyPage from './pages/CrmLoyaltyPage';
import TelesalesPage from './pages/TelesalesPage';
import EcommerceOperationsPage from './pages/EcommerceOperationsPage';
import CustomRemoteTeamsPage from './pages/CustomRemoteTeamsPage';
import DigitalMarketingPage from './pages/DigitalMarketingPage';
import TelehealthPage from './pages/TelehealthPage';
import About from './pages/About';
import ContactForm from './components/ContactForm';
import HomeEn from './pages/HomeEn';
import ServicesEn from './pages/ServicesEn';
import AboutEn from './pages/AboutEn';
import Sectors from './pages/Sectors';
import FAQ from './pages/FAQ';
import Blog from './pages/Blog';
import ArticleDetail from './pages/ArticleDetail';
import Careers from './pages/Careers';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';


function Layout() {
  const { pathname, hash } = useLocation();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const isContactPage = pathname === '/contact' || pathname === '/en/contact';
  const isFaqPage = pathname === '/faq' || pathname === '/en/faq';
  const isCareersPage = pathname === '/careers' || pathname === '/en/careers';
  useEffect(() => {
    document.documentElement.lang = isEnglish ? 'en' : 'ar';
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  }, [isEnglish]);

  // 1. Handle route & hash scrolling
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // 2. Ported from main.js: trigger [data-reveal] animations on every route
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('[data-reveal]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el, i) => {
      el.style.setProperty('--d', `${(i % 3) * 0.1}s`);
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">{isEnglish ? 'Skip to content' : 'تخطي إلى المحتوى'}</a>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Outlet />
        {!isContactPage && !isFaqPage && !isCareersPage && <FinalCTA />}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/about" element={<About />} />
          <Route path="/en" element={<HomeEn />} />
          <Route path="/en/services" element={<ServicesEn />} />
          <Route path="/services/customer-service" element={<CustomerServicePage initialLang="ar" />} />
          <Route path="/en/services/customer-service" element={<CustomerServicePage initialLang="en" />} />
          <Route path="/services/insurance-administration" element={<InsuranceAdministrationPage initialLang="ar" />} />
          <Route path="/en/services/insurance-administration" element={<InsuranceAdministrationPage initialLang="en" />} />
          <Route path="/services/crm-loyalty" element={<CrmLoyaltyPage initialLang="ar" />} />
          <Route path="/en/services/crm-loyalty" element={<CrmLoyaltyPage initialLang="en" />} />
          <Route path="/services/telesales" element={<TelesalesPage initialLang="ar" />} />
          <Route path="/en/services/telesales" element={<TelesalesPage initialLang="en" />} />
          <Route path="/services/e-commerce" element={<EcommerceOperationsPage initialLang="ar" />} />
          <Route path="/en/services/e-commerce" element={<EcommerceOperationsPage initialLang="en" />} />
          <Route path="/services/custom-remote-teams" element={<CustomRemoteTeamsPage initialLang="ar" />} />
          <Route path="/en/services/custom-remote-teams" element={<CustomRemoteTeamsPage initialLang="en" />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketingPage initialLang="ar" />} />
          <Route path="/en/services/digital-marketing" element={<DigitalMarketingPage initialLang="en" />} />
          <Route path="/services/telehealth" element={<TelehealthPage initialLang="ar" />} />
          <Route path="/en/services/telehealth" element={<TelehealthPage initialLang="en" />} />
          <Route path="/en/contact" element={<ContactForm />} />
          <Route path="/en/about" element={<AboutEn />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/en/sectors" element={<Sectors initialLang="en" />} />
          <Route path="/faq" element={<FAQ initialLang="ar" />} />
          <Route path="/en/faq" element={<FAQ initialLang="en" />} />
          <Route path="/en/blog" element={<Navigate to="/blog" replace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<ArticleDetail />} />
          <Route path="/careers" element={<Careers lang="ar" />} />
          <Route path="/en/careers" element={<Careers lang="en" />} />
          <Route path="/privacy" element={<PrivacyPolicyPage initialLang="ar" defaultTab="privacy" />} />
          <Route path="/en/privacy" element={<PrivacyPolicyPage initialLang="en" defaultTab="privacy" />} />
          <Route path="/terms" element={<PrivacyPolicyPage initialLang="ar" defaultTab="terms" />} />
          <Route path="/en/terms" element={<PrivacyPolicyPage initialLang="en" defaultTab="terms" />} />

          {/* Fallback to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}