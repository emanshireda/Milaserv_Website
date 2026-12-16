import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { publicAsset } from '../utils/publicAsset';

const SOCIAL_LINKS = [
  { name: 'WhatsApp', href: 'https://wa.me/201055577579', icon: 'bi-whatsapp' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/milaserv-company/', icon: 'bi-linkedin' },
  { name: 'Instagram', href: 'https://www.instagram.com/milaserv.eg/', icon: 'bi-instagram' },
  { name: 'X', href: 'https://x.com/milaserv', icon: 'bi-twitter-x' },
  { name: 'YouTube', href: 'https://www.youtube.com/@Milaserv', icon: 'bi-youtube' },
  { name: 'Snapchat', href: 'https://www.snapchat.com/@milaserv.eg', icon: 'bi-snapchat' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@milaserv.eg?is_from_webapp=1&sender_device=pc', icon: 'bi-tiktok' },
];

export default function Footer() {
  const { pathname } = useLocation();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const base = isEnglish ? '/en' : '';
  const alternatePath = isEnglish
    ? pathname === '/en/faq'
      ? '/faq'
      : pathname === '/en/services'
        ? '/services'
        : pathname === '/en/about'
          ? '/about'
          : pathname === '/en/contact'
            ? '/contact'
            : pathname === '/en/sectors'
              ? '/sectors'
              : '/'
    : pathname === '/faq'
      ? '/en/faq'
      : pathname === '/services'
        ? '/en/services'
        : pathname === '/about'
          ? '/en/about'
          : pathname === '/contact'
            ? '/en/contact'
            : pathname === '/sectors'
              ? '/en/sectors'
              : '/en';
  const currentYear = new Intl.NumberFormat(isEnglish ? 'en' : 'ar-EG', { numberingSystem: 'latn', useGrouping: false }).format(new Date().getFullYear());

  return (
  <footer className="footer">
    <div className="container">
      <div className="row gy-4">
        <div className="col-lg-4">
          <Link className="brand" to={`${base}/#top`}><img src={publicAsset('Images/Logo1.png')} alt={isEnglish ? 'Milaserv' : 'ميلاسيرف'} width="34"
              height="34"/><span>Milaserv</span></Link>
          <p className="mt-3"><strong>{isEnglish ? 'Your partner for managed healthcare operations.' : 'شريكك في تعهيد وإدارة الخدمات التشغيلية للقطاع الصحي.'}</strong></p>
          <p>{isEnglish
            ? 'We help healthcare organisations across the Gulf improve operational efficiency and enhance customer experience, with specialist remote teams that work as an extension of your team.'
            : 'نساعد المنشآت الصحية في الخليج على رفع كفاءة التشغيل وتحسين تجربة العملاء، بفرق متخصصة عن بعد تعمل كامتداد لفريقك.'}</p>
        </div>
        <div className="col-6 col-lg-2">
          <h2 className="footer__h">{isEnglish ? 'Pages' : 'الصفحة'}</h2>
          <ul>
            <li><Link to={`${base}/services`}>{isEnglish ? 'Services' : 'خدماتنا'}</Link></li>
            <li><Link to={`${base}/faq`}>{isEnglish ? 'FAQ' : 'الأسئلة الشائعة'}</Link></li>
            <li><Link to={`${base}/#${isEnglish ? 'process' : 'how'}`}>{isEnglish ? 'How We Work' : 'كيف نعمل؟'}</Link></li>
            <li><Link to={`${base}/sectors`}>{isEnglish ? 'Sectors' : 'القطاعات'}</Link></li>
            <li><Link to={`${base}/#why`}>{isEnglish ? 'Why Milaserv' : 'لماذا ميلاسيرف؟'}</Link></li>
            <li><Link to={`${base}/privacy`}>{isEnglish ? 'Privacy Policy' : 'سياسة الخصوصية'}</Link></li>
          </ul>
        </div>
        <div className="col-6 col-lg-3">
          <h2 className="footer__h">{isEnglish ? 'Our Services' : 'خدماتنا'}</h2>
          <ul>
            <li><Link to={`${base}/services#svc-1`}>{isEnglish ? 'Customer Service & Contact Centres' : 'خدمة العملاء ومراكز الاتصال'}</Link></li>
            <li><Link to={`${base}/services#svc-2`}>{isEnglish ? 'Medical Insurance Administration' : 'إدارة العمليات التأمينية'}</Link></li>
            <li><Link to={`${base}/services#svc-3`}>{isEnglish ? 'Customer Relationships & Loyalty' : 'إدارة علاقات المرضى وبرامج الولاء'}</Link></li>
            <li><Link to={`${base}/services#svc-4`}>{isEnglish ? 'Telesales Teams' : 'فرق مبيعات هاتفية'}</Link></li>
            <li><Link to={`${base}/services#svc-5`}>{isEnglish ? 'E-commerce Operations' : 'إدارة عمليات التجارة الإلكترونية'}</Link></li>
            <li><Link to={`${base}/services#svc-6`}>{isEnglish ? 'Digital Marketing' : 'التسويق الرقمي'}</Link></li>
            <li><Link to={`${base}/services#svc-7`}>{isEnglish ? 'Telehealth Operations & Support' : 'الاستشارات الطبية عن بُعد'}</Link></li>
          </ul>
        </div>
        <div className="col-lg-3">
          <h2 className="footer__h">{isEnglish ? 'Contact Us' : 'تواصل معنا'}</h2>
          <ul>
            <li><a href="https://calendly.com/milaserv" target="_blank" rel="noopener">{isEnglish ? 'Book a Consultation' : 'احجز استشارة'}</a></li>
          </ul>
          <ul className="footer__socials">
            {SOCIAL_LINKS.map(({ name, href, icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                  <i className={`bi ${icon}`} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <p className="footer__legal" dir={isEnglish ? 'ltr' : 'rtl'}>© <span id="year">{currentYear}</span> {isEnglish ? 'Milaserv. All rights reserved.' : 'ميلاسيرف. جميع الحقوق محفوظة.'}</p>
        <div className="footer__language" dir={isEnglish ? 'ltr' : 'rtl'} aria-label="Language">
          <Link to={isEnglish ? alternatePath : pathname} className={!isEnglish ? 'is-active' : ''}>عربي</Link>
          <Link to={isEnglish ? pathname : alternatePath} className={isEnglish ? 'is-active' : ''}>EN</Link>
        </div>
      </div>
    </div>
  </footer>
  );
}
