import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'فرق العمل عن بُعد المخصصة | ميلاسيرف',
    crumbs: [
      { label: 'الرئيسية', to: '/' },
      { label: 'خدماتنا', to: '/services' },
      { label: 'فرق العمل عن بُعد المخصصة', to: null },
    ],
    eyebrow: 'من اختيار الكفاءات إلى الإدارة والتشغيل',
    title: 'فرق عمل عن بُعد مصممة لاحتياجات منشأتك الصحية',
    lead: 'تختلف احتياجات المنشآت الصحية باختلاف خدماتها وحجم عملياتها، وقد تتطلب مهام تجمع تخصصات لا تغطيها الخدمات القياسية. لذلك تصمم ميلاسيرف فريقك عن بُعد: نحدد الأدوار والمهارات وساعات العمل، ثم نستقطب الكفاءات وندربها وندير عملها اليومي وفق إجراءات منشأتك ومؤشرات أداء متفق عليها.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'اطلب عرضًا مخصصًا',
    rolesTag: 'تشكيل الفريق',
    rolesTitle: 'فريق متكامل يجمع الأدوار التي تحتاجها',
    rolesSubtitle: 'نصمم هيكل فريقك وفق طبيعة عمليات منشأتك، مع إمكانية الجمع بين أدوار متعددة ضمن نموذج تشغيلي واحد، مثل:',
    roles: [
      { icon: 'bi-headset', title: 'فرق دعم المرضى', desc: 'التعامل مع الاستفسارات ومتابعة طلبات المرضى وفق الإجراءات المعتمدة.' },
      { icon: 'bi-calendar-check', title: 'موظفو إدارة المواعيد', desc: 'تنظيم الحجوزات والتأكيدات والتعديلات ومتابعة المواعيد.' },
      { icon: 'bi-person-lines-fill', title: 'مسؤولو خدمات المرضى', desc: 'تنسيق الخدمات ومتابعة الطلبات مع الأقسام المعنية.' },
      { icon: 'bi-clipboard2-check', title: 'مشرفو الجودة والمتابعة', desc: 'مراقبة الالتزام بإجراءات العمل وتقييم جودة الأداء.' },
      { icon: 'bi-bar-chart-line', title: 'محللو البيانات ومؤشرات الأداء', desc: 'تنظيم البيانات التشغيلية وتحليلها وإعداد التقارير.' },
      { icon: 'bi-shield-check', title: 'فرق دعم برامج الرعاية والامتثال', desc: 'متابعة المهام الإدارية والتشغيلية المرتبطة ببرامج الرعاية ومتطلبات الامتثال، وفق نطاق المسؤوليات المحدد.' },
      { icon: 'bi-calculator', title: 'المحاسبون', desc: 'تنفيذ المهام المحاسبية المتفق عليها، مثل متابعة الفواتير والمستحقات وتسوية الحسابات وإعداد التقارير المالية الدورية.' },
    ],
    rolesNote: 'نحدد معك الأدوار وحجم الفريق وساعات العمل بما يناسب منشأتك، دون التقيد بهيكل ثابت.',
    startTitle: 'ابدأ بحجم يناسبك',
    startText: 'يمكنك البدء بموظف أو اثنين ثم التوسع تدريجيًا. وتُحدد التكلفة شهريًا لكل موظف بحسب الدور، وتشمل مقر العمل والمعدات وإدارة الموظفين.',
    workflowTag: 'منهجية التشغيل',
    workflowTitle: 'كيف نبني فريقك خطوة بخطوة؟',
    workflowSubtitle: 'منهجية واضحة تبدأ بفهم متطلباتك وتمتد إلى إدارة الفريق وتطويره.',
    workflow: [
      { title: 'تحديد المتطلبات', desc: 'ندرس طبيعة عمليات منشأتك ونحدد الأدوار والمهارات والخبرات واللغات وساعات العمل، ونعد وصفًا وظيفيًا يعكس احتياجك الفعلي.' },
      { title: 'الاستقطاب والتدريب', desc: 'نختار الكفاءات وفق المتطلبات المحددة، ثم ندربها على خدمات منشأتك وأنظمتها وإجراءاتها قبل بدء التشغيل.' },
      { title: 'إعداد إجراءات التشغيل', desc: 'نضع معك إجراءات تشغيل قياسية (SOPs) تحدد تنفيذ المهام وتوزيع المسؤوليات ومسارات المتابعة والتصعيد، لاتساق الأداء والالتزام بسياساتك.' },
      { title: 'الإدارة والتشغيل', desc: 'نتولى الإدارة اليومية للفريق ومتابعة جودة التنفيذ ومؤشرات الأداء، مع تقارير دورية تمنحك رؤية واضحة للنتائج.' },
      { title: 'التطوير والتعديل', desc: 'نراجع معك الاحتياج والنتائج، مع إمكانية توسيع الفريق أو تقليصه وتعديل مهامه.' },
    ],
    privacyTag: 'سرية وصلاحيات واضحة',
    privacyTitle: 'عمل عن بُعد بسرية وصلاحيات واضحة',
    privacyText: 'يعمل الفريق على أنظمة منشأتك عبر اتصال مشفر، ولا تُحفظ بيانات المرضى خارج هذه الأنظمة، وتُحدد صلاحيات الاطلاع لكل دور.',
    standardsTag: 'التأهيل والجودة',
    standardsTitle: 'معايير تأهيل الفريق وجودة الأداء',
    standardsSubtitle: 'التعامل مع المرضى يتطلب فهمًا لطبيعة الخدمات الصحية والتزامًا بالإجراءات واهتمامًا بجودة التواصل. لذلك نعد الفرق وفق معايير تشمل:',
    standards: [
      { icon: 'bi-mortarboard', title: 'التأهيل المهني', desc: 'تدريب الفريق على المهام والمسؤوليات المرتبطة بأدواره.' },
      { icon: 'bi-list-check', title: 'الالتزام بالإجراءات', desc: 'العمل وفق السياسات وبروتوكولات التواصل والتصعيد المعتمدة لدى المنشأة.' },
      { icon: 'bi-chat-heart', title: 'جودة تجربة المرضى', desc: 'أساليب تواصل مهنية تراعي احتياجات المرضى وخصوصيتهم.' },
      { icon: 'bi-graph-up', title: 'المتابعة المستمرة', desc: 'تقييم الأداء ورصد فرص التحسين وفق مؤشرات الجودة المتفق عليها.' },
    ],
    whyTag: 'لماذا ميلاسيرف؟',
    whyTitle: 'لماذا تختار الحلول المخصصة من ميلاسيرف؟',
    whyItems: [
      { icon: 'bi-diagram-3', title: 'هيكل يناسب احتياجك', desc: 'بدل نموذج موحد، نحدد الأدوار والمهارات والمسؤوليات وفق عمليات منشأتك الفعلية.' },
      { icon: 'bi-people', title: 'أدوار متكاملة في فريق واحد', desc: 'نجمع التخصصات المطلوبة في هيكل منظم بمهام ومسارات تنسيق واضحة.' },
      { icon: 'bi-person-check', title: 'إدارة تخفف أعباءك', desc: 'تتولى ميلاسيرف استقطاب الفريق وتدريبه وإدارته، فتتخفف منشأتك من أعباء التوظيف والإدارة اليومية.' },
      { icon: 'bi-bar-chart', title: 'رؤية واضحة للأداء عبر Mila360', desc: 'تتابع مؤشرات الأداء والتقارير التشغيلية المتفق عليها عبر نظام Mila360.' },
      { icon: 'bi-arrow-repeat', title: 'مرونة تواكب نموك', desc: 'يمكن تعديل حجم الفريق وتوزيع الأدوار ونطاق المهام مع تغير احتياجاتك.' },
    ],
    sectorsTag: 'القطاعات الصحية',
    sectorsTitle: 'حلول فرق العمل عن بُعد لمختلف قطاعات الرعاية الصحية',
    sectorsSubtitle: 'تقدم ميلاسيرف فرق عمل مخصصة للمنشآت الصحية التي تحتاج إلى أدوار متخصصة أو فرق متعددة المهام، مع مراعاة اختلاف طبيعة التشغيل في كل قطاع.',
    sectors: [
      { icon: 'bi-hospital', label: 'المستشفيات والمجمعات الطبية', desc: 'فرق تشغيلية تدعم احتياجات المستشفيات والمجمعات الطبية.', img: 'Images/hospital.jpg' },
      { icon: 'bi-building-add', label: 'العيادات والمراكز الطبية', desc: 'أدوار مرنة للعيادات والمراكز الطبية.', img: 'Images/medical center.jpg' },
      { icon: 'bi-eyedropper', label: 'المختبرات الطبية', desc: 'دعم المهام التشغيلية للمختبرات الطبية.', img: 'Images/lab.jpg' },
      { icon: 'bi-capsule', label: 'الصيدليات وسلاسل الصيدليات', desc: 'فرق تدعم العمليات في الصيدليات وسلاسلها.', img: 'Images/Phramcy.jpg' },
      { icon: 'bi-box-seam', label: 'شركات الأجهزة والمستلزمات الطبية', desc: 'دعم الأدوار التشغيلية لشركات الأجهزة والمستلزمات الطبية.', img: 'Images/healthcare.jpg' },
      { icon: 'bi-heart-pulse', label: 'خدمات التمريض والرعاية المنزلية', desc: 'مساندة تشغيلية لخدمات التمريض والرعاية المنزلية.', img: 'Images/Clinic.webp' },
      { icon: 'bi-laptop', label: 'منصات الرعاية الصحية', desc: 'فرق مخصصة للمنصات والخدمات الصحية الرقمية.', img: 'Images/platforms.jpg' },
    ],
    complianceNote: 'يُحدد الهيكل ونطاق مسؤوليات الفريق وفق احتياجات كل منشأة. وتلتزم ميلاسيرف بالحوكمة والأنظمة والضوابط المعمول بها.',
    faqTitle: 'الأسئلة الشائعة عن فرق العمل المخصصة عن بُعد',
    faqs: [
      { q: 'ما الفرق بين الفريق المخصص والخدمات القياسية؟', a: 'الخدمات القياسية، مثل مركز الاتصال والمبيعات الهاتفية، لها نطاق ومؤشرات محددة مسبقًا. أما الفريق المخصص فيصمم على احتياجاتك: الأدوار والمهارات وعدد الأفراد وساعات العمل والأنظمة ومؤشرات الأداء.' },
      { q: 'هل يمكن الجمع بين أكثر من دور في فريق واحد؟', a: 'نعم. يمكن تصميم فريق يجمع عدة أدوار، مثل دعم المرضى وإدارة المواعيد ومتابعة الجودة وتحليل البيانات والمحاسبة، مع تحديد مسؤوليات كل دور وآليات التنسيق بينها.' },
      { q: 'هل يمكن تحديد المهارات واللغات وساعات العمل المطلوبة؟', a: 'نعم. تحدد هذه المتطلبات في مرحلة دراسة الاحتياجات، ثم يُبنى عليها اختيار الكفاءات وتوزيع الأدوار.' },
      { q: 'كيف تضمن ميلاسيرف توافق الفريق مع إجراءات منشأتي؟', a: 'بتدريب الفريق على أنظمتك وسياساتك المعتمدة، وإعداد إجراءات تشغيل قياسية (SOPs) معك، ثم متابعة الالتزام بها وتقييم جودة التنفيذ.' },
      { q: 'كيف يتم تدريب أعضاء الفريق؟', a: 'يبدأ التدريب بعد اختيار الكفاءات، ويشمل خدمات منشأتك وأنظمتها وإجراءات العمل ومعايير التواصل والتصعيد المرتبطة بالمهام، وذلك قبل بدء التشغيل.' },
      { q: 'كيف يمكنني متابعة أداء الفريق؟', a: 'عبر مؤشرات الأداء والتقارير التشغيلية المتفق عليها في نظام Mila360، لمتابعة سير العمل وتقييم النتائج وتحديد فرص التحسين.' },
      { q: 'هل يمكن تعديل حجم الفريق بعد بدء التشغيل؟', a: 'نعم. يمكن مراجعة عدد الأعضاء وتوزيع الأدوار ونطاق المسؤوليات مع تغير احتياجات التشغيل، بالاتفاق بين الطرفين.' },
      { q: 'كم يستغرق تجهيز فريق مخصص؟', a: 'عادةً حتى شهر من الاتفاق على نطاق العمل. وتختلف المدة بحسب حجم الفريق وتخصصاته ومستوى التدريب والأنظمة المستخدمة، ويحدد الجدول الزمني بعد دراسة احتياجاتك.' },
      { q: 'هل يمكن البدء بموظف واحد؟', a: 'نعم. يمكن البدء بموظف أو اثنين ثم التوسع تدريجيًا بحسب احتياجك.' },
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Custom Remote Teams for Healthcare | Milaserv',
    crumbs: [
      { label: 'Home', to: '/en' },
      { label: 'Our Services', to: '/en/services' },
      { label: 'Custom Remote Teams', to: null },
    ],
    eyebrow: 'The operational roles you need, brought together in one managed team.',
    title: 'Custom Remote Teams for Healthcare',
    lead: 'Milaserv designs, recruits, trains and manages remote teams around your healthcare organisation’s operational needs. Whether you need a specialist function or several roles working together, we define the skills, responsibilities, team size and working hours with you. Your approved systems and procedures guide the work, with regular reporting against agreed performance measures.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Request a Tailored Proposal',
    rolesTag: 'Team structure',
    rolesTitle: 'Combine the roles your operations need',
    rolesSubtitle: 'We can bring several functions into one team, with clear responsibilities and coordination between roles. Depending on your requirements, these may include:',
    roles: [
      { icon: 'bi-headset', title: 'Patient support staff', desc: 'Handle enquiries and follow up on patient requests using your approved procedures.' },
      { icon: 'bi-calendar-check', title: 'Appointment administrators', desc: 'Manage bookings, confirmations, appointment changes and follow-up.' },
      { icon: 'bi-person-lines-fill', title: 'Patient service coordinators', desc: 'Coordinate patient services and follow up on requests with the relevant departments.' },
      { icon: 'bi-clipboard2-check', title: 'Quality assurance supervisors', desc: 'Monitor adherence to approved procedures and review the quality of the team’s work.' },
      { icon: 'bi-bar-chart-line', title: 'Operational data and performance analysts', desc: 'Organise and analyse operational data, track performance indicators and prepare reports.' },
      { icon: 'bi-shield-check', title: 'Care programme and compliance support staff', desc: 'Handle administrative and operational tasks related to care programmes and compliance requirements, within the responsibilities agreed for the role.' },
    ],
    rolesNote: 'We agree the final team size, role mix and working hours with you.',
    workflowTag: 'Our approach',
    workflowTitle: 'How we build and manage your team',
    workflow: [
      { title: 'Define the team requirements', desc: 'We review your operations and specify the roles, responsibilities, skills, experience, languages and working hours required. We turn these requirements into a recruitment brief for selecting the team.' },
      { title: 'Recruit and prepare the team', desc: 'We source and select candidates against the agreed requirements, then train team members on your services, systems and approved procedures before work begins.' },
      { title: 'Agree the operating procedures', desc: 'Together, we develop standard operating procedures (SOPs) for carrying out tasks, assigning responsibilities, following up on work and escalating issues. This gives the team a consistent way to work within your policies.' },
      { title: 'Manage daily work and performance', desc: 'Milaserv manages the team’s daily work, monitors quality and tracks agreed performance indicators. Regular reports show how operations are progressing and the results achieved.' },
      { title: 'Review needs and adjust the team', desc: 'We review operating needs and performance with you to agree changes to responsibilities and whether to increase or reduce team size.' },
    ],
    standardsTag: 'Preparation and quality',
    standardsTitle: 'Clear standards for how the team works',
    standardsSubtitle: 'The team is prepared to understand your services, follow your procedures and communicate professionally with patients and customers. Our preparation and quality reviews cover four areas:',
    standards: [
      { icon: 'bi-mortarboard', title: 'Training for the role', desc: 'Preparation focused on the tasks and responsibilities assigned to each team member.' },
      { icon: 'bi-list-check', title: 'Working to your procedures', desc: 'Following approved policies, communication protocols and escalation procedures.' },
      { icon: 'bi-chat-heart', title: 'Professional communication', desc: 'Supporting the patient and customer experience through communication that considers individual needs and respects privacy.' },
      { icon: 'bi-graph-up', title: 'Ongoing quality review', desc: 'Evaluating performance against agreed quality indicators and identifying opportunities for improvement.' },
    ],
    whyTag: 'Why Milaserv',
    whyTitle: 'A team built around your requirements',
    whyItems: [
      { icon: 'bi-diagram-3', title: 'A structure built around your requirements', desc: 'Roles, skills and responsibilities are defined by the work your organisation needs to carry out, giving you an operating structure tailored to your services and workload.' },
      { icon: 'bi-people', title: 'Several roles, one coordinated team', desc: 'Clear responsibilities and agreed coordination and follow-up procedures help team members work effectively together.' },
      { icon: 'bi-person-check', title: 'Recruitment and management handled for you', desc: 'We handle recruitment, training and daily team management within the agreed scope, helping reduce the additional hiring and supervision work for your organisation.' },
      { icon: 'bi-bar-chart', title: 'Reporting through Mila360', desc: 'Mila360 gives you access to agreed performance indicators and operational reports, so you can review progress, assess results and identify improvements.' },
      { icon: 'bi-arrow-repeat', title: 'Flexibility as your requirements change', desc: 'Team size, role allocation and service scope can be reviewed and adjusted by agreement as your operating needs change.' },
    ],
    sectorsTag: 'Healthcare settings',
    sectorsTitle: 'Support across the healthcare sector',
    sectorsSubtitle: 'Our custom teams support healthcare organisations that need specialist operational roles or a combination of functions, including:',
    sectors: [
      { icon: 'bi-hospital', label: 'Hospitals and medical centres', desc: 'Operational teams for hospitals and medical centres.', img: 'Images/hospital.jpg' },
      { icon: 'bi-building-add', label: 'Clinics and medical practices', desc: 'Flexible roles for clinics and medical practices.', img: 'Images/medical center.jpg' },
      { icon: 'bi-eyedropper', label: 'Medical laboratories', desc: 'Operational support for medical laboratories.', img: 'Images/lab.jpg' },
      { icon: 'bi-capsule', label: 'Pharmacies and pharmacy chains', desc: 'Teams supporting pharmacies and pharmacy chains.', img: 'Images/Phramcy.jpg' },
      { icon: 'bi-box-seam', label: 'Medical device and supply companies', desc: 'Operational support for medical device and supply companies.', img: 'Images/healthcare.jpg' },
      { icon: 'bi-heart-pulse', label: 'Nursing and home healthcare providers', desc: 'Operational support for nursing and home healthcare providers.', img: 'Images/Clinic.webp' },
      { icon: 'bi-laptop', label: 'Healthcare platforms', desc: 'Custom teams for digital healthcare platforms.', img: 'Images/platforms.jpg' },
    ],
    complianceNote: 'We agree the team structure and scope for your organisation, taking account of applicable privacy, data protection and regulatory requirements.',
    faqTitle: 'Frequently asked questions',
    faqs: [
      { q: 'How does a custom team differ from a standard service team?', a: 'A standard service team delivers a defined set of services within an existing scope. A custom team is designed around your organisation’s requirements, including roles, skills, headcount, working hours, the systems it will use and agreed performance measures.' },
      { q: 'Can one team combine several roles?', a: 'Yes. A team can bring together functions such as patient support, appointment administration, quality oversight and data analysis. Each role has defined responsibilities and coordination arrangements within the agreed scope.' },
      { q: 'Can we specify skills, languages and working hours?', a: 'Yes. We define these requirements during the initial assessment and use them to guide recruitment, role allocation and the operating model. What we can provide depends on available resources and the arrangements agreed with your organisation.' },
      { q: 'How will the team follow our procedures?', a: 'We train team members on your approved systems and policies, develop SOPs with your organisation and monitor adherence and work quality once the service begins.' },
      { q: 'What does team training cover?', a: 'Once the team has been selected, we train its members on your services, systems, approved procedures and the communication and escalation standards for their roles. This preparation is completed before launch.' },
      { q: 'How can we monitor the team’s performance?', a: 'You can review agreed performance indicators and operational reports through Mila360 to follow progress, assess results and identify areas for improvement.' },
      { q: 'Can we change team size after launch?', a: 'Yes. We can review headcount, role allocation and responsibilities as your operating needs change. Adjustments are subject to resource availability and agreement between Milaserv and your organisation.' },
      { q: 'How long does it take to set up a custom team?', a: 'The timeline depends on team size, the specialist roles required, training needs and your systems. We set an expected timeline after reviewing your needs and agreeing the scope.' },
    ],
  },
};

export default function CustomRemoteTeamsPage({ initialLang }) {
  const { pathname } = useLocation();
  const lang = initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ar';
  const data = CONTENT[lang];
  const [openFaq, setOpenFaq] = useState(0);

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
        style={{ '--hero-bg': 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85")' }}
      >
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="faq-topo-layer" aria-hidden="true" />
        <div className="container position-relative">
          <nav className="crumbs" aria-label={lang === 'ar' ? 'مسار التصفح' : 'Breadcrumb'}>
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
            <Link className="btn btn-glass btn-lg" to={lang === 'en' ? '/en/contact' : '/contact'}>{data.secondaryCta}</Link>
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="roles">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.rolesTag}</span>
            <h2>{data.rolesTitle}</h2>
            <p>{data.rolesSubtitle}</p>
          </div>
          <div className="svc-why-grid">
            {data.roles.map((item) => (
              <article className="svc-why-card" key={item.title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${item.icon}`} /></span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <p className="svc-compliance-note mt-4" data-reveal>{data.rolesNote}</p>
          {data.startTitle && (
            <article className="svc-why-card mt-4" data-reveal>
              <h3>{data.startTitle}</h3>
              <p>{data.startText}</p>
            </article>
          )}
        </div>
      </section>

      <section className="svc-studio-section" id="workflow">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.workflowTag}</span>
            <h2>{data.workflowTitle}</h2>
            {data.workflowSubtitle && <p>{data.workflowSubtitle}</p>}
          </div>
          <div className="ins-steps-grid">
            {data.workflow.map((step, idx) => (
              <article className="ins-step-card" key={step.title} data-reveal>
                <div className="ins-step-card__top">
                  <span className="ins-step-card__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ins-step-card__icon" aria-hidden="true"><i className="bi bi-arrow-right-circle" /></span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {data.privacyTitle && (
        <section className="svc-studio-section" id="privacy">
          <div className="container">
            <div className="svc-minimal-head" data-reveal>
              <span className="faq-eyebrow-pill">{data.privacyTag}</span>
              <h2>{data.privacyTitle}</h2>
              <p>{data.privacyText}</p>
            </div>
          </div>
        </section>
      )}

      <section className="svc-studio-section" id="standards">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.standardsTag}</span>
            <h2>{data.standardsTitle}</h2>
            <p>{data.standardsSubtitle}</p>
          </div>
          <div className="svc-matrix-grid">
            {data.standards.map((item, idx) => (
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
          <div className="svc-why-grid">
            {data.whyItems.map((item) => (
              <article className="svc-why-card" key={item.title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${item.icon}`} /></span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="faq">
        <div className="container">
          <div className="faq-group">
            <div className="faq-group__header">
              <div className="faq-group__title-wrap">
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className="bi bi-question-lg" /></span>
                <div><h2>{data.faqTitle}</h2></div>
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
