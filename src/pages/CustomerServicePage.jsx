import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'خدمات مراكز الاتصال للقطاع الصحي | ميلاسيرف',
    crumbs: [
      { label: 'الرئيسية', to: '/' },
      { label: 'خدماتنا', to: '/services' },
      { label: 'خدمات مراكز الاتصال للقطاع الصحي', to: null },
    ],
    eyebrow: 'حسّن تجربة عملائك مع فرق متخصصة في خدمة عملاء القطاع الصحي',
    title: 'خدمات مراكز الاتصال للقطاع الصحي',
    lead: 'تساعدك ميلاسيرف على تعهيد خدمة العملاء وإدارة تواصل العملاء بكفاءة من خلال كول سنتر طبي يعمل عن بُعد وفق إجراءات منشأتك واحتياجاتها، بما يدعم عمليات التواصل دون الحاجة إلى توظيف فريق داخلي إضافي.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'اطلب عرضًا مخصصًا',
    channelsTag: 'قنوات وسير العمل',
    channelsTitle: 'نقطة تواصل مستجيبة عبر القنوات التي يفضلها عملاؤك',
    channels: [
      {
        id: 'phone',
        icon: 'bi-telephone-inbound',
        label: 'المكالمات الهاتفية',
        summary: 'استقبال المكالمات الواردة والصادرة والرد على الاستفسارات بوضوح واحترافية وفق إجراءات منشأتك.',
        points: ['الرد الفوري على الاستفسارات الطبية والإدارية', 'تنظيم مسارات التحويل والتصعيد', 'توثيق ملخص المكالمة بدقة'],
      },
      {
        id: 'whatsapp',
        icon: 'bi-whatsapp',
        label: 'واتساب والقنوات الرقمية',
        summary: 'إدارة المحادثات عبر واتساب والبريد الإلكتروني والمنصات الرقمية ضمن نطاق الخدمة المتفق عليه.',
        points: ['متابعة الرسائل والاستفسارات اليومية', 'تأكيد المواعيد وتذكير المرضى', 'توحيد نبرة التواصل مع هوية المنشأة'],
      },
      {
        id: 'followups',
        icon: 'bi-journal-check',
        label: 'المتابعة والجودة والتقارير',
        summary: 'حجز المواعيد ومتابعة الطلبات والشكاوى وتحديث بيانات العملاء مع قياس مستمر للأداء والجودة.',
        points: ['تصعيد الشكاوى والطلبات للجهات المختصة', 'تحديث السجلات وبيانات العملاء', 'تقارير ومؤشرات أداء عبر Mila 360'],
      },
    ],
    scopeTag: 'كيف ندعم خدمة العملاء لديك؟',
    scopeTitle: 'مهام تشغيلية متكاملة تُدار عن بُعد',
    scopeSubtitle: 'فريق مخصص يعمل وفق إجراءات منشأتك دون أعباء التوظيف الداخلي الإضافي.',
    capabilities: [
      {
        icon: 'bi-telephone-inbound',
        title: 'استقبال المكالمات والاستفسارات',
        desc: 'استقبال المكالمات والاستفسارات والرد عليها.',
      },
      {
        icon: 'bi-chat-dots',
        title: 'إدارة التواصل عبر القنوات',
        desc: 'إدارة التواصل عبر الهاتف وواتساب والقنوات الرقمية المتفق عليها.',
      },
      {
        icon: 'bi-calendar-check',
        title: 'حجز المواعيد ومتابعتها',
        desc: 'حجز المواعيد وتأكيدها ومتابعتها.',
      },
      {
        icon: 'bi-exclamation-diamond',
        title: 'متابعة الطلبات والشكاوى',
        desc: 'متابعة الطلبات والشكاوى وتصعيدها إلى الجهات المختصة.',
      },
      {
        icon: 'bi-person-vcard',
        title: 'تسجيل التفاعلات والبيانات',
        desc: 'تسجيل التفاعلات وتحديث بيانات العملاء.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'مؤشرات الأداء والتقارير',
        desc: 'متابعة مؤشرات الأداء وجودة الخدمة وإعداد التقارير المتفق عليها.',
      },
    ],
    sectorsTag: 'القطاعات الصحية',
    sectorsTitle: 'حلول لمختلف قطاعات الرعاية الصحية',
    sectorsSubtitle: 'ندعم المستشفيات والمجمعات الطبية والعيادات والمختبرات والصيدليات ومنصات الرعاية الصحية، وفق احتياجات كل منشأة ونطاق الخدمة المتفق عليه.',
    sectors: [
      { icon: 'bi-hospital', label: 'المستشفيات', img: 'Images/hospital.jpg' },
      { icon: 'bi-building-add', label: 'المجمعات الطبية', img: 'Images/medical center.jpg' },
      { icon: 'bi-heart-pulse', label: 'العيادات', img: 'Images/Clinic.webp' },
      { icon: 'bi-eyedropper', label: 'المختبرات', img: 'Images/lab.jpg' },
      { icon: 'bi-capsule', label: 'الصيدليات', img: 'Images/Phramcy.jpg' },
      { icon: 'bi-laptop', label: 'منصات الرعاية الصحية', img: 'Images/platforms.jpg' },
    ],
    ctaEyebrow: 'تواصل مباشر مع فريقنا',
    ctaTitleQuestion: 'لم تجد إجابة سؤالك؟',
    ctaTitleFollowup: 'تواصل معنا واحجز استشارة.',
    ctaDesc: 'تواصل معنا لمعرفة كيف يمكن لميلاسيرف دعم احتياجات خدمة العملاء في منشأتك الصحية.',
    ctaSecondary: 'تواصل معنا',
    faqTitle: 'اسئلة شائعة عن خدمة العملاء ومراكز الاتصال',
    faqSubtitle: 'إجابات واضحة حول قنوات التواصل، وتخصيص الفريق، ومراقبة الجودة، وحماية بيانات المرضى.',
    faqs: [
      {
        q: 'ما قنوات خدمة العملاء التي يمكن لفريق ميلاسيرف التعامل معها؟',
        a: 'يتعامل الفريق مع قنوات التواصل المتفق عليها، بما يشمل المكالمات الهاتفية الواردة والصادرة، والبريد الإلكتروني، ومحادثات واتساب والمنصات الرقمية الأخرى، وفق نطاق الخدمة.',
      },
      {
        q: 'ما الذي يميز خدمة ميلاسيرف عن مراكز الاتصال التقليدية؟',
        a: 'نوفر فرقًا متخصصة في القطاع الصحي، تعمل وفق إجراءات منشأتك ومعايير الجودة المحددة، مع متابعة مؤشرات الأداء وإمكانية تعديل حجم الفريق ونطاق الخدمة حسب احتياجاتك.',
      },
      {
        q: 'كيف يتم تخصيص فريق خدمة العملاء لمنشأتي الصحية؟',
        a: 'يعمل الفريق من مقر ميلاسيرف في مصر، ويُجهّز باعتباره فريق خدمة عملاء مخصصًا وفق احتياجات منشأتك، مع التدريب على إجراءات العمل والأنظمة المستخدمة لضمان جاهزيته قبل بدء التشغيل.',
      },
      {
        q: 'كم يستغرق تجهيز الفريق وبدء التشغيل؟',
        a: 'يستغرق التجهيز وبدء التشغيل عادةً نحو شهر، وفقًا لطبيعة الخدمة ومتطلبات منشأتك الصحية.',
      },
      {
        q: 'هل يمكن للفريق العمل وفق أنظمتنا وإجراءاتنا؟',
        a: 'نعم، يعمل الفريق وفق إجراءات العمل المعتمدة لدى منشأتك، ويستخدم الأنظمة المطلوبة ضمن نطاق الخدمة المتفق عليه.',
      },
      {
        q: 'كيف يمكنني متابعة أداء فريق خدمة العملاء؟',
        a: 'من خلال نظام Mila 360، الذي يتيح متابعة أداء الفريق والمهام ومؤشرات الأداء المتفق عليها، بما يساعدك على تقييم مستوى الخدمة.',
      },
      {
        q: 'كيف تتم مراقبة جودة المكالمات والتفاعلات؟',
        a: 'يتولى فريق ضمان الجودة مراجعة المكالمات والتفاعلات وفق المعايير المتفق عليها، لتقييم الأداء وتحديد فرص التحسين.',
      },
      {
        q: 'كيف تتعامل ميلاسيرف مع بيانات المرضى والمعلومات الصحية؟',
        a: 'نتعامل مع البيانات وفق سياسات الخصوصية وضوابط حماية البيانات المعتمدة، مع تنظيم صلاحيات الوصول ومراعاة الأنظمة المعمول بها في الدولة التي تعمل بها منشأتك.',
      },
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Healthcare Contact Centre Services | Milaserv',
    crumbs: [
      { label: 'Home', to: '/en' },
      { label: 'Our Services', to: '/en/services' },
      { label: 'Healthcare Contact Centre Services', to: null },
    ],
    eyebrow: 'Your contact centre team, built and managed for you',
    title: 'Healthcare Contact Centre Services',
    lead: 'Give patients and customers a responsive point of contact without recruiting an additional internal team. Milaserv provides dedicated remote teams with healthcare customer service expertise, helping you manage communications efficiently across phone, WhatsApp, and agreed digital channels, in line with your procedures and requirements.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Request a Tailored Proposal',
    channelsTag: 'Channels & Workflows',
    channelsTitle: 'Responsive support across the channels your patients use',
    channels: [
      {
        id: 'phone',
        icon: 'bi-telephone-inbound',
        label: 'Phone Calls',
        summary: 'Answer incoming calls and respond to customer enquiries clearly in line with your procedures.',
        points: ['Prompt handling of patient & service enquiries', 'Structured escalation to internal teams', 'Accurate call logging & notes'],
      },
      {
        id: 'whatsapp',
        icon: 'bi-whatsapp',
        label: 'WhatsApp & Digital Channels',
        summary: 'Manage conversations on WhatsApp and agreed digital channels within your defined service scope.',
        points: ['Consistent digital message handling', 'Appointment confirmations & follow-ups', 'Aligned tone with your healthcare brand'],
      },
      {
        id: 'followups',
        icon: 'bi-journal-check',
        label: 'Coordination, QA & Reporting',
        summary: 'Coordinate appointments, follow up requests and complaints, update records, and monitor performance.',
        points: ['Requests & complaints follow-up', 'Customer records & data updates', 'Performance indicators & Mila360 visibility'],
      },
    ],
    scopeTag: 'What We Handle for Your Organisation',
    scopeTitle: 'Dedicated remote operations shaped around your workflows',
    scopeSubtitle: 'Built and managed around your procedures, systems, and agreed reporting standards.',
    capabilities: [
      {
        icon: 'bi-telephone-inbound',
        title: 'Calls and enquiries',
        desc: 'Answer incoming calls and respond to customer enquiries.',
      },
      {
        icon: 'bi-chat-dots',
        title: 'Communication across channels',
        desc: 'Manage conversations by phone, on WhatsApp, and through the digital channels agreed with you.',
      },
      {
        icon: 'bi-calendar-check',
        title: 'Appointment coordination',
        desc: 'Book, confirm, and follow up on appointments.',
      },
      {
        icon: 'bi-exclamation-diamond',
        title: 'Requests and complaints',
        desc: 'Follow up on requests and complaints, escalating them to the appropriate teams.',
      },
      {
        icon: 'bi-person-vcard',
        title: 'Customer records',
        desc: 'Document interactions and update customer information.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'Performance and reporting',
        desc: 'Monitor performance indicators and service quality, and prepare the reports agreed with your organisation.',
      },
    ],
    sectorsTag: 'Healthcare Settings',
    sectorsTitle: 'Specialist support across healthcare settings',
    sectorsSubtitle: "We work with hospitals, medical centres, clinics, laboratories, pharmacies, and digital health platforms. The service is tailored to your organisation's needs and the scope agreed with you.",
    sectors: [
      { icon: 'bi-hospital', label: 'Hospitals', img: 'Images/hospital.jpg' },
      { icon: 'bi-building-add', label: 'Medical centres', img: 'Images/medical center.jpg' },
      { icon: 'bi-heart-pulse', label: 'Clinics', img: 'Images/Clinic.webp' },
      { icon: 'bi-eyedropper', label: 'Laboratories', img: 'Images/lab.jpg' },
      { icon: 'bi-capsule', label: 'Pharmacies', img: 'Images/Phramcy.jpg' },
      { icon: 'bi-laptop', label: 'Digital health platforms', img: 'Images/platforms.jpg' },
    ],
    ctaEyebrow: 'DIRECT CONSULTATION',
    ctaTitleQuestion: 'Still have a question?',
    ctaTitleFollowup: 'Talk to our team and book a consultation.',
    ctaDesc: 'Talk to our team about the customer service support your healthcare organisation needs.',
    ctaSecondary: 'Contact Us',
    faqTitle: 'Frequently asked questions',
    faqSubtitle: 'Clear answers on supported channels, dedicated team setup, quality assurance, and patient data governance.',
    faqs: [
      {
        q: 'Which customer service channels can the team manage?',
        a: 'Your team can handle inbound and outbound phone calls, email, WhatsApp, and other digital platforms within the agreed service scope.',
      },
      {
        q: 'How is Milaserv different from a traditional contact centre?',
        a: 'Our teams specialise in healthcare and work to your procedures and agreed quality standards. We track performance indicators and can adjust team size and service scope as your needs change.',
      },
      {
        q: "How do you build a team around our organisation's needs?",
        a: "Your dedicated customer service team works from Milaserv's office in Egypt. We prepare the team to meet your requirements, train its members on your procedures and systems, and confirm readiness before launch.",
      },
      {
        q: 'How long does it take to get started?',
        a: "It typically takes around one month to prepare the team and begin operations. Timing depends on the service and your organisation's requirements.",
      },
      {
        q: 'Can the team work with our systems and procedures?',
        a: "Yes. We follow your organisation's approved procedures and use the systems required within the agreed service scope.",
      },
      {
        q: "How can we track the team's performance?",
        a: 'You can use Mila360 to review team performance, tasks, and agreed performance indicators, giving you a clear view of service quality.',
      },
      {
        q: 'How do you check the quality of calls and interactions?',
        a: 'Our quality assurance team reviews calls and interactions against the agreed standards. These reviews assess performance and identify opportunities to improve.',
      },
      {
        q: 'How do you handle patient data and health information?',
        a: 'We handle patient data and health information under approved privacy policies and data protection controls. We manage access permissions and take account of the regulations that apply where your organisation operates.',
      },
    ],
  },
};

export default function CustomerServicePage({ initialLang }) {
  const { pathname } = useLocation();
  const resolvedLang =
    initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/')
      ? 'en'
      : 'ar';

  const [activeChannel, setActiveChannel] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const data = CONTENT[resolvedLang];

  useEffect(() => {
    document.title = data.pageTitle;
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.dir;
  }, [data]);

  const currentChannel = data.channels[activeChannel];

  return (
    <div dir={data.dir} lang={data.lang} className="faq-page svc-detail-page">
      {/* ================= HERO ================= */}
      <section
        className="page-hero svc-detail-hero"
        id="top"
        style={{ '--hero-bg': 'url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80")' }}
      >
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="faq-topo-layer" aria-hidden="true" />
        <div className="container position-relative">
          <nav className="crumbs" aria-label={resolvedLang === 'ar' ? 'مسار التصفح' : 'Breadcrumb'}>
            <ol>
              {data.crumbs.map((crumb) => (
                <li key={crumb.label}>
                  {crumb.to ? (
                    <Link to={crumb.to}>{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            <span>{data.eyebrow}</span>
          </div>

          <h1>{data.title}</h1>

          <div className="svc-detail-hero__lead">
            <p>{data.lead}</p>
          </div>

          <div className="page-hero__actions">
            <a
              className="btn btn-brand-light btn-lg"
              href="https://calendly.com/milaserv"
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.primaryCta}
            </a>
            <a className="btn btn-glass btn-lg" href="#contact">
              {data.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE CHANNEL SWITCHER ================= */}
      <section className="svc-studio-section" id="channels">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.channelsTag}</span>
            <h2>{data.channelsTitle}</h2>
          </div>

          <div className="svc-channel-tabs" role="tablist" aria-label={data.channelsTag}>
            {data.channels.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={activeChannel === idx}
                className={`svc-channel-tab ${activeChannel === idx ? 'is-active' : ''}`}
                onClick={() => setActiveChannel(idx)}
              >
                <i className={`bi ${ch.icon}`} aria-hidden="true" />
                <span>{ch.label}</span>
              </button>
            ))}
          </div>

          <div className="svc-channel-panel" role="tabpanel" key={currentChannel.id}>
            <div className="svc-channel-panel__top">
              <span className="faq-dark-icon-badge" aria-hidden="true">
                <i className={`bi ${currentChannel.icon}`} />
              </span>
              <div>
                <h3>{currentChannel.label}</h3>
                <p>{currentChannel.summary}</p>
              </div>
            </div>

            <div className="svc-channel-points">
              {currentChannel.points.map((pt) => (
                <div className="svc-channel-point" key={pt}>
                  <i className="bi bi-check2-circle" aria-hidden="true" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLEAN NUMBERED SCOPE LIST ================= */}
      <section className="svc-studio-section svc-studio-section--alt" id="scope">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.scopeTag}</span>
            <h2>{data.scopeTitle}</h2>
            <p>{data.scopeSubtitle}</p>
          </div>

          <div className="svc-matrix-grid">
            {data.capabilities.map((item, idx) => (
              <div className="svc-matrix-row" key={item.title} data-reveal>
                <span className="svc-matrix-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="faq-dark-icon-badge" aria-hidden="true">
                  <i className={`bi ${item.icon}`} />
                </span>
                <div className="svc-matrix-text">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ + BOTTOM CONSULTATION BANNER ================= */}
      <section className="svc-studio-section svc-studio-section--alt" id="faq">
        <div className="container">
          <div className="faq-group">
            <div className="faq-group__header">
              <div className="faq-group__title-wrap">
                <span className="faq-dark-icon-badge" aria-hidden="true">
                  <i className="bi bi-question-lg" />
                </span>
                <div>
                  <h2>{data.faqTitle}</h2>
                  <p className="svc-faq-sub">{data.faqSubtitle}</p>
                </div>
              </div>
            </div>

            <div className="faq-accordion-list">
              {data.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                const numLabel = String(idx + 1).padStart(2, '0');
                return (
                  <article
                    key={item.q}
                    className={`faq-glass-card ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-glass-card__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}
                    >
                      <span className="faq-glass-card__num">{numLabel}</span>
                      <span className="faq-glass-card__question">{item.q}</span>
                      <span className="faq-glass-card__icon" aria-hidden="true">
                        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-plus-lg'}`} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-glass-card__panel">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}