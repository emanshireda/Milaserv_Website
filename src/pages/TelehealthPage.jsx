import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';
import { publicAsset } from '../utils/publicAsset';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'الطب عن بُعد | ميلاسيرف',
    home: 'الرئيسية',
    services: 'خدماتنا',
    crumb: 'الطب عن بُعد',
    eyebrow: 'استشارة طبية عن بُعد، تقلل الزحام وتسرّع رحلة المريض.',
    title: 'الطب عن بُعد',
    lead: 'توفر ميلاسيرف لمنشأتك الصحية خدمة طب عن بُعد متكاملة، تتيح للمرضى التواصل مع أطباء مؤهلين من مختلف التخصصات قبل الوصول إلى المنشأة فعليًا، لتحديد الأشعة أو التحاليل المطلوبة، أو تقديم المتابعة والاستشارة المناسبة لحالتهم. ونتولى الإدارة التشغيلية الكاملة للخدمة، من حجز المواعيد ومتابعة المرضى قبل الاستشارة وبعدها، وفق إجراءات منشأتك ومعاييرها. كما يمكن مناقشة توفير الأطباء أنفسهم ضمن نطاق الخدمة، بحسب احتياجات منشأتك واتفاقها مع ميلاسيرف.',
    primaryCta: 'احجز استشارة',
    challengesTag: 'التحديات التشغيلية',
    challengesTitle: 'التحديات التي تساعدك خدمة الطب عن بُعد على تجاوزها',
    challenges: [
      ['ازدحام المنشآت الصحية بزيارات متكررة', 'يضطر كثير من المرضى للحضور إلى المنشأة لإجراءات كان يمكن إنجازها عن بُعد، مما يزيد الضغط على الاستقبال والعيادات.'],
      ['بطء الوصول إلى استشارة طبية', 'يحتاج بعض المرضى وقتًا طويلًا للحصول على موعد أو رد طبي، خاصة في الحالات البسيطة التي لا تستدعي حضورًا فعليًا.'],
      ['انقطاع التواصل مع المريض بين الزيارات', 'دون قناة ثابتة للتواصل، قد يفقد المريض الصلة بالمنشأة بين مرحلة وأخرى من رحلته العلاجية.'],
      ['أعباء تشغيل الخدمة داخليًا', 'يتطلب تقديم استشارات عن بُعد بشكل منظم أدوات وتنسيقًا مستمرًا مع الأطباء، وهو ما قد يصعب على فريق المنشأة إدارته بالتوازي مع مهامه الأساسية.'],
    ],
    supportTag: 'سير الاستشارات عن بُعد',
    supportTitle: 'كيف تدعم خدمة الطب عن بُعد منشأتك الصحية؟',
    supportSubtitle: 'نتولى الإدارة التشغيلية الكاملة لمراحل الاستشارة عن بُعد، من الحجز حتى المتابعة، وفق نطاق الخدمة المتفق عليه مع منشأتك.',
    support: [
      ['حجز المواعيد وتنسيقها', 'استقبال طلبات الاستشارة عن بُعد، وتحديد الموعد المناسب مع الطبيب المختص، وتأكيد الحجز وإرسال التذكيرات للمريض.'],
      ['الاستشارة الأولية وتحديد الفحوصات المطلوبة', 'دعم جلسة الاستشارة، لتحديد الأشعة أو التحاليل اللازمة قبل الزيارة الحضورية، إن وُجدت.'],
      ['متابعة المرضى قبل الاستشارة', 'التواصل مع المريض للتأكد من استيفاء البيانات والمستندات المطلوبة، وتجهيزه للاستشارة في الموعد المحدد.'],
      ['متابعة ما بعد الاستشارة', 'التواصل مع المريض لمتابعة نتائج الفحوصات أو التوجيهات الطبية، وتنسيق أي موعد تالٍ عند الحاجة.'],
      ['توثيق البيانات ومتابعة الأداء', 'تسجيل بيانات الاستشارات والمواعيد على الأنظمة المعتمدة، وإعداد تقارير دورية توضح سير العمليات ومؤشرات الأداء.'],
    ],
    whyTag: 'لماذا تختار ميلاسيرف؟',
    whyTitle: 'لماذا تختار ميلاسيرف لخدمة الطب عن بُعد؟',
    why: [
      ['فريق طبي متخصص بخبرة في القطاع الصحي', 'يدير الخدمة فريق مدرب على طبيعة العمل الصحي، يفهم احتياجات المرضى والمنشآت الصحية على حد سواء.'],
      ['تنظيم كامل لرحلة المريض عن بُعد', 'من الحجز إلى المتابعة بعد الاستشارة، نضمن عدم ضياع أي خطوة أو تأخر في التواصل مع المريض.'],
      ['مرونة في نموذج التشغيل', 'يمكن لمنشأتك الاختيار بين إدارة العملية التشغيلية فقط، أو مناقشة توفير الأطباء ضمن الخدمة، بحسب احتياجاتها.'],
      ['أداء قابل للقياس', 'نتابع مؤشرات الأداء المتفق عليها عبر نظام Mila360، لتوفير رؤية واضحة لسير الاستشارات ونتائجها.'],
    ],
    approachTag: 'خطوات البدء والتشغيل',
    approachTitle: 'كيف نبدأ معك؟',
    approach: [
      ['تحديد نطاق الخدمة', 'نتفق معك على نوع الاستشارات المطلوبة، وما إذا كانت منشأتك بحاجة لإدارة العملية التشغيلية فقط، أو مناقشة توفير الأطباء ضمن الخدمة.'],
      ['إعداد إجراءات الحجز والمتابعة', 'نجهز آليات حجز المواعيد ومتابعة المرضى قبل الاستشارة وبعدها، وفق معايير منشأتك.'],
      ['تجهيز فريق الدعم التشغيلي', 'نعد فريق الدعم اللازم لإدارة الحجز والمتابعة والتوثيق، ونؤهله وفق خدمات منشأتك ومعاييرها.'],
      ['التشغيل ومتابعة الجودة', 'يبدأ الفريق تنفيذ الخدمة وفق الخطة المتفق عليها، مع متابعة الجودة وإتاحة التقارير عبر نظام Mila360.'],
      ['تحسين الأداء والتوسع', 'نراجع النتائج بصورة دورية لتطوير آليات العمل، مع إمكانية توسيع نطاق الخدمة وفق الحاجة.'],
    ],
    faqTitle: 'الأسئلة الشائعة عن خدمة الطب عن بُعد',
    faqs: [
      ['هل توفر ميلاسيرف الأطباء أم تدير الحجز والمتابعة فقط؟', 'تدير ميلاسيرف العملية التشغيلية الكاملة للخدمة، من الحجز إلى المتابعة، ويمكن مناقشة توفير الأطباء ضمن نطاق الخدمة بحسب احتياج منشأتك.'],
      ['ما التخصصات الطبية المتاحة ضمن الخدمة؟', 'يتم تحديد التخصصات المطلوبة وفق احتياجات منشأتك عند بدء التعاون، بما يتناسب مع طبيعة الحالات التي تستقبلها.'],
      ['كيف تتم متابعة المريض بعد الاستشارة؟', 'يتولى فريق ميلاسيرف التواصل مع المريض لمتابعة نتائج الفحوصات أو التوجيهات الطبية، وتنسيق أي موعد تالٍ عند الحاجة، وفق الإجراءات المعتمدة.'],
      ['هل يمكن ربط الخدمة بنظام الحجز المستخدم لدى منشأتنا؟', 'نعم، يمكن للفريق العمل على نظام الحجز المستخدم لدى منشأتك، بعد تحديد الصلاحيات والتدريب ومتطلبات التشغيل اللازمة.'],
      ['كيف يتم ضمان جودة متابعة المرضى؟', 'من خلال تدريب الفريق على إجراءات واضحة للحجز والمتابعة، ومراجعة الأداء عبر نظام Mila360.'],
      ['هل تناسب الخدمة جميع المنشآت الصحية؟', 'يتم تحديد نموذج الخدمة المناسب وفق طبيعة منشأتك، سواء كانت مستشفى أو مجمعًا طبيًا أو عيادة أو مختبرًا أو صيدلية أو منصة صحية، بما يتوافق مع احتياجاتها التشغيلية.'],
      ['هل تتوافق الخدمة مع متطلبات حماية بيانات المرضى؟', 'تدار بيانات المرضى وفق الضوابط والمتطلبات التنظيمية المعمول بها في القطاع الصحي، بالتنسيق مع منشأتك لضمان الالتزام بمعايير الخصوصية المعتمدة.'],
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Telemedicine Services | Milaserv',
    home: 'Home',
    services: 'Our Services',
    crumb: 'Telemedicine Services',
    eyebrow: 'Medical Consultations from Anywhere. Less Congestion. A More Efficient Patient Journey.',
    title: 'Telemedicine Services',
    lead: 'Milaserv provides your healthcare facility with a comprehensive telemedicine service that enables patients to connect remotely with qualified physicians across various medical specialties before visiting your facility in person. These consultations help determine the need for diagnostic imaging or laboratory tests, provide appropriate medical advice, and support patients with follow-up care based on their individual needs. We manage the entire operational process, from appointment scheduling and patient coordination to pre-consultation and post-consultation follow-ups, in accordance with your facility’s procedures and standards. The provision of physicians can also be discussed as part of the service scope, depending on your facility’s requirements and the agreement with MilaServ.',
    primaryCta: 'Book a Consultation',
    challengesTag: 'Operational Challenges',
    challengesTitle: 'Challenges Our Telemedicine Service Helps You Overcome',
    challenges: [
      ['Overcrowding Caused by Unnecessary In-Person Visits', 'Many patients need to visit healthcare facilities for procedures or consultations that could be handled remotely, increasing pressure on reception teams and outpatient clinics.'],
      ['Delays in Accessing Medical Consultations', 'Some patients face long waiting times to secure an appointment or receive medical guidance, particularly for straightforward cases that do not require an in-person visit.'],
      ['Gaps in Patient Communication Between Visits', 'Without a consistent communication channel, patients may lose contact with the healthcare facility between different stages of their care journey.'],
      ['The Operational Burden of Managing Telemedicine Internally', 'Delivering organized remote consultations requires dedicated tools, ongoing coordination with physicians, and continuous follow-up, which can be challenging for facility teams to manage alongside their core responsibilities.'],
    ],
    supportTag: 'Remote Consultation Workflow',
    supportTitle: 'How Does Our Telemedicine Service Support Your Healthcare Facility?',
    supportSubtitle: 'We manage the complete operational workflow of remote consultations, from appointment booking to patient follow-up, based on the service scope agreed upon with your facility.',
    support: [
      ['Appointment Scheduling and Coordination', 'We receive telemedicine requests, coordinate suitable appointment times with the relevant physicians, confirm bookings, and send appointment reminders to patients.'],
      ['Initial Consultation and Diagnostic Test Coordination', 'We support the initial consultation process to help determine whether diagnostic imaging or laboratory tests are required before an in-person visit, where applicable.'],
      ['Pre-Consultation Patient Follow-Up', 'We contact patients to ensure all required information and documents are provided and that they are prepared for their consultation at the scheduled time.'],
      ['Post-Consultation Follow-Up', 'We follow up with patients regarding test results and medical instructions, and coordinate subsequent appointments whenever necessary.'],
      ['Data Documentation and Performance Monitoring', 'We record consultation and appointment details in the approved systems and provide periodic reports outlining operational progress and key performance indicators (KPIs).'],
    ],
    whyTag: 'Why Milaserv?',
    whyTitle: 'Why Choose Milaserv for Telemedicine Services?',
    why: [
      ['A Specialized Team with Healthcare Industry Experience', 'Our service is managed by a team trained in healthcare operations, with an understanding of the needs of both patients and healthcare facilities.'],
      ['End-to-End Management of the Remote Patient Journey', 'From appointment scheduling to post-consultation follow-up, we coordinate every step to ensure continuity of communication and prevent missed follow-ups or unnecessary delays.'],
      ['Flexible Operating Models', 'Your facility can choose between outsourcing the operational management of the service or discussing physician provision as part of the service scope, depending on its specific requirements.'],
      ['Measurable Performance', 'We monitor agreed-upon performance indicators through the Mila360 system, giving your facility clear visibility into consultation workflows and service performance.'],
    ],
    approachTag: 'Getting Started',
    approachTitle: 'How Do We Get Started?',
    approach: [
      ['Defining the Service Scope', 'We work with you to identify the required consultation types and determine whether your facility needs operational management only or would also like to discuss physician provision as part of the service.'],
      ['Setting Up Scheduling and Follow-Up Procedures', 'We establish appointment scheduling and patient follow-up processes, both before and after consultations, in line with your facility’s standards and procedures.'],
      ['Preparing the Operational Support Team', 'We assign and prepare the team responsible for appointment coordination, patient follow-up, and documentation, ensuring they are trained according to your facility’s services and operating standards.'],
      ['Service Launch and Quality Monitoring', 'Our team begins delivering the service according to the agreed plan, with ongoing quality monitoring and performance reporting through the Mila360 system.'],
      ['Performance Optimization and Scaling', 'We regularly review performance results to identify opportunities for improvement and refine operational workflows, with the flexibility to expand the service scope as your needs evolve.'],
    ],
    faqTitle: 'Frequently Asked Questions About Telemedicine Services',
    faqs: [
      ['Does Milaserv provide physicians, or does it only manage appointments and follow-ups?', 'Milaserv manages the entire operational process, from appointment scheduling to patient follow-up. Physician provision can also be discussed as part of the service scope, depending on your facility’s requirements.'],
      ['Which medical specialties are available through the service?', 'The required medical specialties are determined at the beginning of the partnership based on your facility’s needs and the types of cases it handles.'],
      ['How are patients followed up after their consultations?', 'The MilaServ team contacts patients to follow up on test results and medical instructions, and coordinates any subsequent appointments when necessary, in accordance with your facility’s approved procedures.'],
      ['Can the service be integrated with our facility’s existing booking system?', 'Yes. Our team can work with your facility’s existing appointment scheduling system, subject to defining the required access permissions, providing the necessary training, and meeting operational requirements.'],
      ['How do you ensure the quality of patient follow-up?', 'We ensure consistent follow-up through structured team training, clearly defined scheduling and follow-up procedures, and ongoing performance reviews through the Mila360 system.'],
      ['Is the service suitable for all types of healthcare facilities?', 'The appropriate service model is determined based on your facility’s nature and operational requirements. The service can support hospitals, medical complexes, clinics, laboratories, pharmacies, and digital healthcare platforms.'],
      ['Does the service comply with patient data protection requirements?', 'Patient data is handled in accordance with the applicable healthcare regulations and data protection requirements, in coordination with your facility to ensure compliance with its approved privacy standards.'],
    ],
  },
};

export default function TelehealthPage({ initialLang }) {
  const { pathname } = useLocation();
  const resolvedLang =
    initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/')
      ? 'en'
      : 'ar';
  const data = CONTENT[resolvedLang];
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
        style={{ '--hero-bg': `url("${publicAsset('Images/Telehealth.jpg')}")` }}
      >
        <div className="page-hero__glow" aria-hidden="true" />
        <div className="faq-topo-layer" aria-hidden="true" />
        <div className="container position-relative">
          <nav className="crumbs" aria-label={resolvedLang === 'ar' ? 'مسار التصفح' : 'Breadcrumb'}>
            <ol>
              <li><Link to={resolvedLang === 'en' ? '/en' : '/'}>{data.home}</Link></li>
              <li><Link to={resolvedLang === 'en' ? '/en/services' : '/services'}>{data.services}</Link></li>
              <li><span aria-current="page">{data.crumb}</span></li>
            </ol>
          </nav>
          <div className="hero-eyebrow"><span className="eyebrow-dot" /><span>{data.eyebrow}</span></div>
          <h1>{data.title}</h1>
          <div className="svc-detail-hero__lead"><p>{data.lead}</p></div>
          <div className="page-hero__actions">
            <a className="btn btn-brand-light btn-lg" href="https://calendly.com/milaserv" target="_blank" rel="noopener noreferrer">{data.primaryCta}</a>
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="challenges">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.challengesTag}</span>
            <h2>{data.challengesTitle}</h2>
          </div>
          <div className="svc-matrix-grid">
            {data.challenges.map(([title, desc], idx) => (
              <article className="svc-matrix-row" key={title} data-reveal>
                <span className="svc-matrix-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${['bi-people', 'bi-clock-history', 'bi-chat-square-dots', 'bi-gear'][idx]}`} /></span>
                <div className="svc-matrix-text"><h3>{title}</h3><p>{desc}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="support">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.supportTag}</span>
            <h2>{data.supportTitle}</h2>
            <p>{data.supportSubtitle}</p>
          </div>
          <div className="svc-matrix-grid">
            {data.support.map(([title, desc], idx) => (
              <article className="svc-matrix-row" key={title} data-reveal>
                <span className="svc-matrix-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${['bi-calendar-check', 'bi-file-medical', 'bi-person-check', 'bi-arrow-repeat', 'bi-clipboard-data'][idx]}`} /></span>
                <div className="svc-matrix-text"><h3>{title}</h3><p>{desc}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="why-milaserv">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.whyTag}</span>
            <h2>{data.whyTitle}</h2>
          </div>
          <div className="svc-why-grid svc-why-grid--two-col">
            {data.why.map(([title, desc], idx) => (
              <article className="svc-why-card" key={title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${['bi-heart-pulse', 'bi-signpost-split', 'bi-arrow-left-right', 'bi-bar-chart-line'][idx]}`} /></span>
                <h3>{title}</h3><p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="approach">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.approachTag}</span>
            <h2>{data.approachTitle}</h2>
          </div>
          <div className="ins-steps-grid">
            {data.approach.map(([title, desc], idx) => (
              <article className="ins-step-card" key={title} data-reveal>
                <div className="ins-step-card__top">
                  <span className="ins-step-card__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ins-step-card__icon" aria-hidden="true"><i className={`bi ${['bi-ui-checks', 'bi-calendar2-check', 'bi-person-gear', 'bi-play-circle', 'bi-graph-up-arrow'][idx]}`} /></span>
                </div>
                <h3>{title}</h3><p>{desc}</p>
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
                <h2>{data.faqTitle}</h2>
              </div>
            </div>
            <div className="faq-accordion-list">
              {data.faqs.map(([question, answer], idx) => {
                const isOpen = openFaq === idx;
                return (
                  <article key={question} className={`faq-glass-card ${isOpen ? 'is-open' : ''}`}>
                    <button type="button" className="faq-glass-card__trigger" aria-expanded={isOpen} onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}>
                      <span className="faq-glass-card__num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="faq-glass-card__question">{question}</span>
                      <span className="faq-glass-card__icon" aria-hidden="true"><i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-plus-lg'}`} /></span>
                    </button>
                    {isOpen && <div className="faq-glass-card__panel"><p>{answer}</p></div>}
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
