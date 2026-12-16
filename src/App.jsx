import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation, Link } from 'react-router-dom';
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
import { ARTICLES } from './data/articles';

const SEO_BY_PATH = {
  '/': ['شريكك في تعهيد وإدارة الخدمات التشغيلية للقطاع الصحي | ميلاسيرف', 'خدمات تعهيد وتشغيل متخصصة للمنشآت الصحية في المملكة والخليج.'],
  '/en': ['Healthcare Outsourcing Across the Gulf | Milaserv', 'Managed healthcare outsourcing teams for organisations across Saudi Arabia and the Gulf.'],
  '/services': ['خدمات ميلاسيرف للقطاع الصحي | ميلاسيرف', 'خدمات تشغيلية متخصصة للمنشآت الصحية تشمل الاتصالات والتأمين والمبيعات والتجارة الرقمية والتسويق والرعاية عن بُعد.'],
  '/en/services': ['Healthcare Services & Managed Teams | Milaserv', 'Specialist healthcare operations services across contact centres, insurance, sales, e-commerce, marketing and telehealth.'],
  '/about': ['عن ميلاسيرف | ميلاسيرف', 'تعرف على ميلاسيرف وخبرتنا في تعهيد وإدارة الخدمات التشغيلية للقطاع الصحي في الخليج.'],
  '/en/about': ['About Milaserv | Milaserv', 'Learn about Milaserv and its healthcare operations outsourcing expertise across Saudi Arabia and the Gulf.'],
  '/contact': ['تواصل مع ميلاسيرف | ميلاسيرف', 'تواصل مع فريق ميلاسيرف لمناقشة احتياجات منشأتك الصحية وحجز استشارة.'],
  '/en/contact': ['Contact Milaserv | Milaserv', 'Contact the Milaserv team to discuss your healthcare organisation’s needs and book a consultation.'],
  '/sectors': ['القطاعات الصحية التي نخدمها | ميلاسيرف', 'حلول تشغيلية متخصصة للمستشفيات والمراكز والمختبرات والصيدليات والمنصات الصحية وخدمات الطب الاتصالي.'],
  '/en/sectors': ['Healthcare Sectors We Serve | Milaserv', 'Specialist operational support for hospitals, clinics, laboratories, pharmacies, platforms and telehealth providers.'],
  '/faq': ['الأسئلة الشائعة | ميلاسيرف', 'إجابات حول تعهيد الخدمات التشغيلية للقطاع الصحي وتخصيص الفرق وجودة الأداء وحماية البيانات.'],
  '/en/faq': ['Frequently Asked Questions | Milaserv', 'Answers about healthcare outsourcing, managed teams, service quality and data protection.'],
  '/blog': ['مدونة ميلاسيرف | ميلاسيرف', 'مقالات متخصصة في تعهيد الرعاية الصحية وتجربة المرضى والتحول الرقمي وتشغيل المنشآت الصحية.'],
  '/careers': ['الوظائف في ميلاسيرف | ميلاسيرف', 'استكشف فرص العمل المتاحة وانضم إلى فريق يدعم الخدمات التشغيلية للقطاع الصحي.'],
  '/en/careers': ['Careers at Milaserv | Milaserv', 'Explore career opportunities and join the team supporting healthcare operations.'],
  '/privacy': ['سياسة الخصوصية | ميلاسيرف', 'اطلع على كيفية جمع ميلاسيرف واستخدام وحماية البيانات الشخصية وفق سياسة الخصوصية.'],
  '/en/privacy': ['Privacy Policy | Milaserv', 'Review how Milaserv collects, uses and protects personal data under our privacy policy.'],
  '/terms': ['شروط الخدمة | ميلاسيرف', 'اطلع على الشروط والأحكام المتعلقة باستخدام خدمات وموقع ميلاسيرف.'],
  '/en/terms': ['Terms of Service | Milaserv', 'Review the terms and conditions governing Milaserv services and website use.'],
  '/services/customer-service': ['خدمات مراكز الاتصال للقطاع الصحي | ميلاسيرف', 'إدارة تواصل المرضى والمواعيد والاستفسارات عبر فرق متخصصة لمراكز الاتصال الطبية.'],
  '/en/services/customer-service': ['Healthcare Contact Centre Services | Milaserv', 'Specialist teams managing patient enquiries, appointments and communications across multiple channels.'],
  '/services/insurance-administration': ['إدارة الموافقات التأمينية والمطالبات الطبية | ميلاسيرف', 'خدمات تحقق أهلية التأمين والموافقات ومتابعة المطالبات وحل حالات الرفض.'],
  '/en/services/insurance-administration': ['Insurance Administration & Medical Claims | Milaserv', 'Insurance eligibility checks, authorisations, claims follow-up and denial management for healthcare providers.'],
  '/services/crm-loyalty': ['إدارة علاقات العملاء وبرامج الولاء للمنشآت الصحية | ميلاسيرف', 'إدارة بيانات العملاء والاحتفاظ بهم وبرامج الولاء المخصصة للقطاع الصحي.'],
  '/en/services/crm-loyalty': ['Healthcare CRM & Loyalty Programmes | Milaserv', 'Patient data management, relationship strategies and loyalty programmes for healthcare organisations.'],
  '/services/telesales': ['فرق المبيعات الهاتفية للمنشآت | ميلاسيرف', 'فرق مبيعات هاتفية متخصصة لتحويل فرص التواصل إلى حجوزات ونمو للإيرادات.'],
  '/en/services/telesales': ['Telesales Teams for Healthcare | Milaserv', 'Specialist telesales teams that turn patient and customer conversations into appointments and bookings.'],
  '/services/e-commerce': ['إدارة التجارة الإلكترونية وتشغيل المتاجر | ميلاسيرف', 'دعم متاجر الصيدليات والمنصات الصحية الإلكترونية والطلبات واستفسارات العملاء والعمليات اليومية.'],
  '/en/services/e-commerce': ['E-commerce Operations | Milaserv', 'Operational support for digital pharmacies, healthcare stores, orders and customer enquiries.'],
  '/services/custom-remote-teams': ['فرق العمل عن بُعد المخصصة | ميلاسيرف', 'تصميم وتدريب وإدارة فرق تشغيل عن بُعد تلائم احتياجات منشأتك الصحية.'],
  '/en/services/custom-remote-teams': ['Custom Remote Teams for Healthcare | Milaserv', 'Dedicated remote teams designed, trained and managed around healthcare operations.'],
  '/services/digital-marketing': ['خدمات التسويق الرقمي للقطاع الصحي | ميلاسيرف', 'كتابة المحتوى وتحسين محركات البحث والحملات الإعلانية والتصميم والفيديو للمنشآت الصحية.'],
  '/en/services/digital-marketing': ['Digital Marketing Services | Milaserv', 'Healthcare content, SEO, advertising, design and video services that build a stronger digital presence.'],
  '/services/telehealth': ['إدارة خدمات الاستشارات الطبية عن بُعد | ميلاسيرف', 'دعم الحجوزات ومتابعة المرضى وتشغيل خدمات الرعاية الصحية عن بُعد.'],
  '/en/services/telehealth': ['Telehealth Services & Support | Milaserv', 'Telehealth bookings, patient follow-up and operational support for virtual care providers.'],
};


function Layout() {
  const { pathname, hash } = useLocation();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const isContactPage = pathname === '/contact' || pathname === '/en/contact';
  const isFaqPage = pathname === '/faq' || pathname === '/en/faq';
  const isCareersPage = pathname === '/careers' || pathname === '/en/careers';

  useEffect(() => {
    let seo = SEO_BY_PATH[pathname];

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.split('/').pop();
      const article = ARTICLES.find((item) => item.slug === slug);
      seo = article
        ? [`${article.title} | ميلاسيرف`, article.excerpt]
        : ['المقال غير موجود | ميلاسيرف', 'تعذر العثور على المقال المطلوب في مدونة ميلاسيرف.'];
    }

    if (!seo) {
      seo = isEnglish
        ? ['Page Not Found | Milaserv', 'The requested page could not be found on the Milaserv website.']
        : ['الصفحة غير موجودة | ميلاسيرف', 'تعذر العثور على الصفحة المطلوبة في موقع ميلاسيرف.'];
    }

    document.title = seo[0];
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', seo[1]);
  }, [pathname, isEnglish]);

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

function NotFound() {
  return (
    <section className="section" aria-labelledby="not-found-title">
      <div className="container text-center">
        <h1 id="not-found-title" className="visually-hidden">404</h1>
        <p className="h2 mb-3">عذراً، لم نتمكن من العثور على الصفحة</p>
        <p dir="ltr">Sorry, we could not find the page.</p>
        <Link className="btn btn-brand-light btn-lg mt-3" to="/">العودة إلى الرئيسية</Link>
      </div>
    </section>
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

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}