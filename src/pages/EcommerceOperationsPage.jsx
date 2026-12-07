import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'إدارة التجارة الإلكترونية وتشغيل المتاجر | ميلاسيرف',
    crumbs: [
      { label: 'الرئيسية', to: '/' },
      { label: 'خدماتنا', to: '/services' },
      { label: 'إدارة التجارة الإلكترونية', to: null },
    ],
    eyebrow: 'فريق متخصص يدير عمليات متجرك الإلكتروني، ويمنحك مساحة أكبر للتركيز على نمو أعمالك',
    title: 'إدارة التجارة الإلكترونية وتشغيل المتاجر',
    lead: 'توفر ميلاسيرف فرق تشغيل متخصصة تعمل عن بُعد لإدارة المهام اليومية لمتجرك الإلكتروني، من إدارة الطلبات وتحديث المنتجات إلى خدمة العملاء ومتابعة الشحنات وإعداد التقارير. يعمل الفريق وفق إجراءات منشأتك وأنظمتها المعتمدة، دون الحاجة إلى بناء فريق داخلي إضافي، مع وضوح الأداء وإمكانية متابعته.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'اطلب عرضًا مخصصًا',
    scopeTag: 'نطاق الخدمة',
    scopeTitle: 'كيف ندعم إدارة متجرك الإلكتروني؟',
    scopeSubtitle: 'نغطي مراحل العمل اليومي وننسق المهام بين المتجر والعملاء والجهات المعنية، وفق نطاق الخدمة المتفق عليه.',
    capabilities: [
      {
        icon: 'bi-bag-check',
        title: 'إدارة الطلبات وتأكيدها',
        desc: 'استلام الطلبات ومراجعتها وتأكيدها، وتحديث حالتها والتواصل مع العملاء بشأنها وفق إجراءات المتجر وحتى اكتمال التسليم.',
      },
      {
        icon: 'bi-box-seam',
        title: 'إدارة المنتجات والمخزون',
        desc: 'إضافة المنتجات وتحديث بياناتها وأوصافها وأسعارها والكميات المتاحة، باستخدام المعلومات المعتمدة من منشأتك.',
      },
      {
        icon: 'bi-chat-dots',
        title: 'خدمة عملاء المتجر الإلكتروني',
        desc: 'التعامل مع الاستفسارات والطلبات عبر الهاتف وواتساب والقنوات الرقمية المتفق عليها، والتنسيق بشأن الحالات التي تحتاج إلى الفرق المختصة.',
      },
      {
        icon: 'bi-truck',
        title: 'متابعة الشحنات والمرتجعات',
        desc: 'التنسيق مع الجهات المعنية لمتابعة الشحنات والتعامل مع طلبات الإرجاع والاسترداد وفق سياسات المتجر.',
      },
      {
        icon: 'bi-star',
        title: 'إدارة التقييمات والآراء',
        desc: 'متابعة تقييمات العملاء والرد عليها وفق الإرشادات المعتمدة، وتوثيق الملاحظات وتصعيد الحالات التي تتطلب معالجة.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'متابعة الأداء وإعداد التقارير',
        desc: 'إعداد تقارير دورية عن حالة الطلبات وأداء خدمة العملاء والشحنات والمرتجعات، وفق المؤشرات ونطاق الخدمة المتفق عليه.',
      },
    ],
    whyTag: 'لماذا ميلاسيرف؟',
    whyTitle: 'تشغيل منظم يتيح لفريقك التركيز على نمو الأعمال',
    whyItems: [
      {
        icon: 'bi-bullseye',
        title: 'مساحة أكبر للتركيز على النمو',
        desc: 'نتولى مهام التشغيل اليومية المتفق عليها، مما يتيح لفريقك التركيز على التخطيط والتسويق وتطوير المنتجات والفرص التجارية.',
      },
      {
        icon: 'bi-people',
        title: 'فريق متخصص دون أعباء التوظيف',
        desc: 'نختار الفريق وندربه وندير عمله اليومي، مع تحديد واضح للمهام والمسؤوليات وآليات المتابعة.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'إجراءات متوافقة مع متجرك',
        desc: 'يعمل الفريق على الأنظمة والإجراءات المعتمدة لدى منشأتك، مع متابعة تنفيذ المهام وجودة الأداء.',
      },
      {
        icon: 'bi-sliders',
        title: 'مرونة تواكب احتياجات المتجر',
        desc: 'يمكن مراجعة حجم الفريق ونطاق المهام وتعديلهما بالاتفاق وفق تطور حجم الطلبات ومتطلبات التشغيل.',
      },
    ],
    workflowTag: 'آلية العمل',
    workflowTitle: 'كيف نبدأ إدارة متجرك الإلكتروني؟',
    workflowSubtitle: 'خطوات تشغيل واضحة لتجهيز الفريق ومواءمة مهامه مع احتياجات منشأتك قبل بدء العمل.',
    onboarding: [
      {
        icon: 'bi-search',
        title: 'فهم احتياجات متجرك',
        desc: 'نراجع نشاطك ومنصة التجارة الإلكترونية وآلية إدارة الطلبات وخدمة العملاء، ثم نحدد المهام والمؤشرات ونطاق الخدمة.',
      },
      {
        icon: 'bi-person-badge',
        title: 'اختيار الفريق وتجهيزه',
        desc: 'نختار الكفاءات المناسبة وندربها على أنظمة المتجر وإجراءات العمل وسياسات التعامل مع العملاء.',
      },
      {
        icon: 'bi-play-circle',
        title: 'بدء التشغيل والمتابعة',
        desc: 'يبدأ الفريق تنفيذ المهام اليومية وفق الإجراءات المعتمدة، مع متابعة الجودة وإعداد تقارير دورية عن الأداء والنتائج.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'التحسين والتوسع',
        desc: 'نراجع مؤشرات التشغيل دوريًا لتحديد فرص التحسين، ونتفق على تعديل حجم الفريق أو نطاق الخدمات عند الحاجة.',
      },
    ],
    kpisTag: 'مؤشرات الأداء التشغيلية',
    kpisTitle: 'مؤشرات واضحة لمتابعة عمليات متجرك',
    kpisSubtitle: 'تتضمن التقارير الدورية مؤشرات تشغيلية متفقًا عليها تغطي الطلبات وخدمة العملاء والشحنات والمرتجعات:',
    kpis: [
      { icon: 'bi-bag-check', metric: 'حالة الطلبات', measure: 'متابعة سير الطلبات وتحديث حالتها حتى اكتمال التسليم.' },
      { icon: 'bi-headset', metric: 'أداء خدمة العملاء', measure: 'متابعة أداء الاستفسارات والطلبات عبر قنوات التواصل المتفق عليها.' },
      { icon: 'bi-truck', metric: 'الشحنات', measure: 'رصد حالة الشحنات ومتابعتها مع الجهات المعنية.' },
      { icon: 'bi-arrow-return-left', metric: 'المرتجعات', measure: 'متابعة طلبات الإرجاع والاسترداد وفق سياسة المتجر.' },
    ],
    sectorsTag: 'التجارة الإلكترونية الصحية',
    sectorsTitle: 'دعم تشغيلي لمتاجر ومنصات الرعاية الصحية',
    sectorsSubtitle: 'نكيّف الخدمة مع المنتجات أو الخدمات الإلكترونية وطريقة عمل منشأتك والسياسات المعتمدة لديها.',
    sectors: [
      {
        icon: 'bi-capsule',
        label: 'الصيدليات الإلكترونية',
        desc: 'دعم الطلبات وتحديث بيانات المنتجات والكميات ومتابعة الشحنات واستفسارات العملاء وفق إجراءات وضوابط نشاط الصيدلية.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-box-seam',
        label: 'متاجر المستلزمات والأجهزة الطبية',
        desc: 'تنظيم قوائم المنتجات وتحديث بياناتها وأسعارها وإدارة الطلبات ومتابعة الشحن والمرتجعات وخدمة العملاء.',
        img: 'Images/healthcare.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'منصات الرعاية الصحية',
        desc: 'دعم عمليات الطلبات والخدمات الإلكترونية وإدارة استفسارات المستخدمين ومتابعة الحالات وفق متطلبات المنصة.',
        img: 'Images/platforms.jpg',
      },
    ],
    complianceNote: 'تُنفذ الخدمات في الأنظمة المعتمدة ووفق سياسات منشأتك، مع مراعاة متطلبات الخصوصية وحماية البيانات والضوابط التنظيمية المعمول بها.',
    faqTitle: 'الأسئلة الشائعة عن إدارة التجارة الإلكترونية',
    faqSubtitle: 'إجابات حول المهام التشغيلية والمنصات والتقارير والتعامل مع بيانات العملاء.',
    faqs: [
      {
        q: 'ما المهام التي يمكن لفريق ميلاسيرف توليها؟',
        a: 'وفق احتياجاتك والنطاق المتفق عليه، يمكن للفريق استقبال الطلبات وتأكيدها، وتحديث المنتجات والمخزون، وخدمة العملاء، ومتابعة الشحنات والمرتجعات، وإدارة التقييمات وإعداد التقارير.',
      },
      {
        q: 'هل يمكن لفريقكم العمل على منصة متجري الحالية؟',
        a: 'نعم. نحدد متطلبات التشغيل وصلاحيات الوصول إلى المنصة والأنظمة الحالية، ثم ندرب الفريق على تنفيذ المهام المتفق عليها.',
      },
      {
        q: 'ما الفرق بين الاستعانة بفريق خارجي والتوظيف الداخلي؟',
        a: 'تسند إلى فريق متخصص مهام تشغيلية محددة، بينما تتولى ميلاسيرف الاستقطاب والتدريب والإدارة اليومية. وتستمر منشأتك في متابعة الأداء عبر المؤشرات والتقارير المتفق عليها دون إنشاء فريق داخلي إضافي.',
      },
      {
        q: 'هل يمكن زيادة حجم الفريق مع نمو الطلبات؟',
        a: 'يمكن مراجعة حجم الفريق ومسؤولياته مع تغير حجم الطلبات واحتياجات التشغيل، وتُعتمد التعديلات بالاتفاق ووفق الموارد المتاحة.',
      },
      {
        q: 'كيف تتم متابعة أداء الفريق وجودة التشغيل؟',
        a: 'نتابع مؤشرات الأداء المتفق عليها ونعد تقارير دورية توضح سير العمليات وحالة الطلبات وملاحظات العملاء، لتقييم النتائج وتحديد فرص التحسين.',
      },
      {
        q: 'كيف تتعاملون مع بيانات العملاء والطلبات؟',
        a: 'يعمل الفريق وفق سياسات الخصوصية وضوابط حماية البيانات المعتمدة لدى منشأتك. وتُحدد صلاحيات الوصول إلى الأنظمة والمعلومات بحسب مهام كل عضو والمتطلبات التنظيمية ذات الصلة.',
      },
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'E-commerce Management & Store Operations | Milaserv',
    crumbs: [
      { label: 'Home', to: '/en' },
      { label: 'Our Services', to: '/en/services' },
      { label: 'E-commerce Operations', to: null },
    ],
    eyebrow: 'Give your online store a dedicated operations team',
    title: 'E-commerce Management & Store Operations',
    lead: 'Milaserv provides dedicated remote teams to manage the daily work behind your online store. We handle orders, product updates, customer enquiries, shipment follow-up and reporting through your existing systems and approved processes. With clear responsibilities and agreed measures, you stay informed while your internal team focuses on the business.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Request a Tailored Proposal',
    scopeTag: 'Service Scope',
    scopeTitle: 'From order handling to customer follow-up',
    scopeSubtitle: 'Choose the support your store needs across daily operations, with responsibilities and follow-up arrangements agreed in advance.',
    capabilities: [
      {
        icon: 'bi-bag-check',
        title: 'Order handling and confirmation',
        desc: 'Receive, review and confirm orders, update their status and keep customers informed until delivery is complete, following your approved procedures.',
      },
      {
        icon: 'bi-box-seam',
        title: 'Product listings and stock information',
        desc: 'Add products and update listing details, descriptions, prices and available quantities using information approved by your organisation.',
      },
      {
        icon: 'bi-chat-dots',
        title: 'Store customer support',
        desc: 'Handle enquiries and requests by phone, WhatsApp and agreed digital channels. We coordinate cases that need input from your specialist teams.',
      },
      {
        icon: 'bi-truck',
        title: 'Shipment and returns follow-up',
        desc: 'Coordinate shipment tracking and handle return and refund requests in line with your store policies, keeping post-order follow-up organised.',
      },
      {
        icon: 'bi-star',
        title: 'Customer reviews and feedback',
        desc: 'Monitor ratings and reviews, respond according to your approved guidelines, and record feedback for follow-up or escalation.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'Operational reporting',
        desc: 'Review regular reports on order status, customer service performance, shipments and returns, based on agreed indicators and scope.',
      },
    ],
    whyTag: 'Why Milaserv',
    whyTitle: 'Organised operations that give your team room to grow',
    whyItems: [
      {
        icon: 'bi-bullseye',
        title: 'More focus on business growth',
        desc: 'We take on the daily tasks defined in your service scope, giving your team more room for planning, marketing, product development and commercial opportunities.',
      },
      {
        icon: 'bi-people',
        title: 'A team we recruit, train and manage',
        desc: 'We handle team selection, training and daily management, with clear responsibilities and follow-up arrangements.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'Workflows that follow your procedures',
        desc: 'Your team uses your approved systems and processes. We monitor task completion and quality to help reduce disruption and avoidable errors.',
      },
      {
        icon: 'bi-sliders',
        title: 'Support that can adapt to demand',
        desc: 'Team size and responsibilities can be reviewed as order volumes and operational requirements change, subject to agreement and available resources.',
      },
    ],
    workflowTag: 'How We Start',
    workflowTitle: 'How we put your operations team in place',
    workflowSubtitle: 'A clear setup process prepares the team for your store before daily operations begin.',
    onboarding: [
      {
        icon: 'bi-search',
        title: 'Define the work',
        desc: 'We review your business, e-commerce platform, order processes and customer service setup, then agree tasks, performance indicators and service scope.',
      },
      {
        icon: 'bi-person-badge',
        title: 'Select and train your team',
        desc: 'We choose specialists suited to the work and train them on your store systems, approved workflows and customer service policies.',
      },
      {
        icon: 'bi-play-circle',
        title: 'Start operations and monitor quality',
        desc: 'The team starts work under your approved procedures, with ongoing quality monitoring and regular reports on performance and results.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Review and adapt',
        desc: 'We review operational indicators regularly, identify improvements and agree changes to staffing or service scope as your store evolves.',
      },
    ],
    kpisTag: 'Operational Performance',
    kpisTitle: 'Clear indicators for your store operations',
    kpisSubtitle: 'Regular reports cover agreed operational indicators across orders, customer support, shipments and returns:',
    kpis: [
      { icon: 'bi-bag-check', metric: 'Order status', measure: 'Follow order progress and status updates through completed delivery.' },
      { icon: 'bi-headset', metric: 'Customer service performance', measure: 'Review enquiry and request handling across agreed channels.' },
      { icon: 'bi-truck', metric: 'Shipments', measure: 'Track shipment status and follow up with the relevant parties.' },
      { icon: 'bi-arrow-return-left', metric: 'Returns', measure: 'Monitor return and refund requests under your store policy.' },
    ],
    sectorsTag: 'Healthcare E-commerce',
    sectorsTitle: 'Operational support for healthcare stores and platforms',
    sectorsSubtitle: 'We shape the service around the products or online services you offer, the way your organisation operates and its approved policies.',
    sectors: [
      {
        icon: 'bi-capsule',
        label: 'Online pharmacies',
        desc: 'Support orders, product and quantity updates, shipment follow-up and customer enquiries in line with your pharmacy procedures and controls.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-box-seam',
        label: 'Medical supplies and equipment stores',
        desc: 'Organise listings, update product details and prices, manage orders, and support shipment tracking, returns and customer service.',
        img: 'Images/healthcare.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'Healthcare platforms',
        desc: 'Support operations behind orders and online services, manage user enquiries and follow up on cases within the agreed scope.',
        img: 'Images/platforms.jpg',
      },
    ],
    complianceNote: 'Work takes place in your approved systems and follows your policies and applicable privacy, data protection and regulatory requirements.',
    faqTitle: 'Frequently asked questions about e-commerce operations',
    faqSubtitle: 'Answers on operational tasks, existing platforms, reporting and customer data.',
    faqs: [
      {
        q: 'What can Milaserv manage for our online store?',
        a: 'Depending on your needs and the agreed scope, we can receive and confirm orders, update product and stock information, support customers, follow up on shipments and returns, manage reviews and provide operational reports.',
      },
      {
        q: 'Can your team work on the platform we already use?',
        a: 'Yes. We confirm operating requirements and access permissions for your existing platform and systems, then train the team to carry out the agreed tasks.',
      },
      {
        q: 'How does outsourcing compare with hiring an internal team?',
        a: 'You assign a defined set of tasks to a specialist team, with recruitment and training managed by Milaserv. Your organisation continues to monitor performance through agreed indicators and reports without creating an additional internal team.',
      },
      {
        q: 'Can the team grow as order volumes increase?',
        a: 'Yes. We can review team size and responsibilities as order volumes and operating needs change. Adjustments depend on available resources and agreement between Milaserv and your organisation.',
      },
      {
        q: 'How will we track performance and service quality?',
        a: 'We monitor agreed performance indicators and provide regular reports covering daily operations, order status and customer feedback. You can use these to assess results and identify opportunities to improve.',
      },
      {
        q: 'How do you handle customer and order data?',
        a: 'Our team follows your approved privacy policies and data protection controls. Access to systems and information is defined by the tasks each team member needs to carry out, in line with applicable requirements.',
      },
    ],
  },
};

export default function EcommerceOperationsPage({ initialLang }) {
  const { pathname } = useLocation();
  const resolvedLang =
    initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/')
      ? 'en'
      : 'ar';
  const [openFaq, setOpenFaq] = useState(0);
  const data = CONTENT[resolvedLang];

  useEffect(() => {
    document.title = data.pageTitle;
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.dir;
  }, [data]);

  return (
    <div dir={data.dir} lang={data.lang} className="faq-page svc-detail-page">
      <section
        className="page-hero svc-detail-hero"
        id="top"
        style={{ '--hero-bg': 'url("https://images.unsplash.com/photo-1681505515542-3a6c4ef756c4?auto=format&fit=crop&w=1600&q=80")' }}
      >
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="faq-topo-layer" aria-hidden="true" />
        <div className="container position-relative">
          <nav className="crumbs" aria-label={resolvedLang === 'ar' ? 'مسار التصفح' : 'Breadcrumb'}>
            <ol>
              {data.crumbs.map((crumb) => (
                <li key={crumb.label}>
                  {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="hero-eyebrow"><span className="eyebrow-dot" /><span>{data.eyebrow}</span></div>
          <h1>{data.title}</h1>
          <div className="svc-detail-hero__lead"><p>{data.lead}</p></div>
          <div className="page-hero__actions">
            <a className="btn btn-brand-light btn-lg" href="https://calendly.com/milaserv" target="_blank" rel="noopener noreferrer">{data.primaryCta}</a>
            <Link className="btn btn-glass btn-lg" to={resolvedLang === 'en' ? '/en/contact' : '/contact'}>{data.secondaryCta}</Link>
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="scope">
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
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${item.icon}`} /></span>
                <div className="svc-matrix-text"><h3>{item.title}</h3><p>{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="why">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.whyTag}</span>
            <h2>{data.whyTitle}</h2>
          </div>
          <div className="svc-why-grid svc-why-grid--two-col">
            {data.whyItems.map((item) => (
              <article className="svc-why-card" key={item.title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${item.icon}`} /></span>
                <h3>{item.title}</h3><p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="onboarding">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.workflowTag}</span>
            <h2>{data.workflowTitle}</h2>
            <p>{data.workflowSubtitle}</p>
          </div>
          <div className="ins-steps-grid">
            {data.onboarding.map((step, idx) => (
              <article className="ins-step-card" key={step.title} data-reveal>
                <div className="ins-step-card__top">
                  <span className="ins-step-card__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ins-step-card__icon" aria-hidden="true"><i className={`bi ${step.icon}`} /></span>
                </div>
                <h3>{step.title}</h3><p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="kpis">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.kpisTag}</span>
            <h2>{data.kpisTitle}</h2>
            <p>{data.kpisSubtitle}</p>
          </div>
          <div className="ins-kpi-all-grid ins-kpi-all-grid--two-col">
            {data.kpis.map((kpi) => (
              <article className="ins-kpi-item" key={kpi.metric} data-reveal>
                <div className="ins-kpi-item__head">
                  <span className="ins-kpi-item__icon" aria-hidden="true"><i className={`bi ${kpi.icon}`} /></span>
                  <h3>{kpi.metric}</h3>
                </div>
                <p>{kpi.measure}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="faq">
        <div className="container">
          <div className="faq-group">
            <div className="faq-group__header">
              <div className="faq-group__title-wrap">
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className="bi bi-question-lg" /></span>
                <div><h2>{data.faqTitle}</h2><p className="svc-faq-sub">{data.faqSubtitle}</p></div>
              </div>
            </div>
            <div className="faq-accordion-list">
              {data.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <article key={item.q} className={`faq-glass-card ${isOpen ? 'is-open' : ''}`}>
                    <button type="button" className="faq-glass-card__trigger" aria-expanded={isOpen} onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}>
                      <span className="faq-glass-card__num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="faq-glass-card__question">{item.q}</span>
                      <span className="faq-glass-card__icon" aria-hidden="true"><i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-plus-lg'}`} /></span>
                    </button>
                    {isOpen && <div className="faq-glass-card__panel"><p>{item.a}</p></div>}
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
