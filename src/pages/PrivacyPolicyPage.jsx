import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/legal.css';

const LEGAL_CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    eyebrow: 'الخصوصية والشروط القانونية',
    title: 'سياسة الخصوصية وشروط الخدمة',
    subtitle: 'نلتزم في Milaserv بالشفافية وحماية بيانات عملائنا وشركائنا وفق أعلى معايير الأمان والامتثال.',
    crumbsHome: 'الرئيسية',
    crumbsCurrent: 'سياسة الخصوصية والشروط',
    tocTitle: 'محتويات الوثيقة',
    tabs: [
      { id: 'privacy', icon: 'bi-shield-lock', label: 'سياسة الخصوصية' },
      { id: 'terms', icon: 'bi-file-earmark-text', label: 'شروط الخدمة' },
    ],
    documents: {
      privacy: {
        pageTitle: 'سياسة الخصوصية | Milaserv',
        heading: 'سياسة الخصوصية – Milaserv',
        intro:
          'في MilaServ، نحن ملتزمون باحترام وحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع، استخدام، الكشف عن وحماية معلوماتك الشخصية عند زيارتك لموقعنا، أو التواصل مع فريقنا، أو استخدام خدماتنا. باستخدامك لموقعنا (www.milaserv.com) أو التعامل معنا كعميل، فإنك توافق على شروط هذه السياسة.',
        sections: [
          {
            id: 'p-1',
            num: '01',
            title: 'من نحن',
            text: 'Milaserv هي مزود خدمات مدارة خارجية B2B مقرها مصر، تقدم فرق خدمة عملاء، مبيعات هاتفية، عمليات التجارة الإلكترونية، محتوى، وتصميم للعملاء في دول الخليج وما بعدها.',
          },
          {
            id: 'p-2',
            num: '02',
            title: 'المعلومات التي نجمعها',
            subsections: [
              {
                heading: '2.1 معلومات تقدمها لنا:',
                items: [
                  'الاسم، اسم الشركة، المسمى الوظيفي',
                  'البريد الإلكتروني ورقم الهاتف',
                  'تفاصيل الأعمال أو متطلبات الخدمة',
                  'محتوى التواصل (رسائل البريد، النماذج، الرسائل)',
                  'الملفات أو المستندات المشتركة عبر البوابة',
                ],
              },
              {
                heading: '2.2 معلومات يتم جمعها تلقائيًا:',
                items: [
                  'عنوان IP ونوع المتصفح',
                  'نوع الجهاز ونظام التشغيل',
                  'الصفحات التي تمت زيارتها',
                  'الوقت والتاريخ',
                  'مصدر الإحالة (LinkedIn، Google، إلخ)',
                ],
              },
              {
                heading: '2.3 استخدام بوابة العملاء والحساب:',
                items: [
                  'نشاط تسجيل الدخول وإجراءات المستخدم',
                  'الملفات المرفوعة وسجلات الاستخدام',
                  'تاريخ المهام والرسائل (للعملاء فقط)',
                ],
              },
            ],
          },
          {
            id: 'p-3',
            num: '03',
            title: 'كيفية استخدام معلوماتك',
            items: [
              'الرد على الاستفسارات وتقديم الخدمات المطلوبة',
              'إرسال العروض، العقود، ومستندات الانضمام',
              'إعداد فرق العملاء، سير العمل، وأدوات التقارير',
              'تقديم تحديثات الأداء والتواصل مع العملاء',
              'تحسين موقعنا وخدماتنا وحملاتنا التسويقية',
              'ضمان أمان المنصة والامتثال القانوني',
            ],
            highlight: 'نحن لا نبيع أو نؤجر معلوماتك الشخصية لأي طرف ثالث.',
          },
          {
            id: 'p-4',
            num: '04',
            title: 'حماية معلوماتك',
            items: [
              'بنية تحتية سحابية آمنة (AWS، Google Cloud)',
              'تشفير شامل للمعلومات الحساسة',
              'المصادقة الثنائية للوصول إلى بوابة العملاء',
              'ضوابط وصول بناءً على الدور وسجلات النشاط',
              'اتفاقيات عدم الإفشاء للبائعين وبروتوكولات GRC',
            ],
          },
          {
            id: 'p-5',
            num: '05',
            title: 'تخزين البيانات والتحويل الدولي',
            text: 'قد يتم تخزين بياناتك على خوادم في مصر أو مناطق سحابية آمنة أخرى، مع الالتزام بالقوانين المحلية والدولية عند الحاجة.',
          },
          {
            id: 'p-6',
            num: '06',
            title: 'من نشارك البيانات معه',
            items: [
              'موظفو Milaserv المرخصون والمتعاقدون',
              'منصات التخزين السحابي أو CRM (Google Drive، HubSpot)',
              'السلطات القانونية عند الطلب',
              'شركاء طرف ثالث يساعدون في نجاح العميل (تحت NDA)',
            ],
            highlight: 'نحن لا نشارك البيانات مع شبكات الإعلانات أو وسطاء البيانات.',
          },
          {
            id: 'p-7',
            num: '07',
            title: 'البريد الإلكتروني، التواصل، وملفات تعريف الارتباط',
            items: [
              'عند تقديم نموذج اتصال أو حجز مكالمة، قد تتلقى رسائل بريدية متعلقة بالخدمة، ويمكنك إلغاء الاشتراك في أي وقت',
              'نستخدم ملفات تعريف الارتباط لتحليلات الموقع وإدارة الجلسات وتحسين تجربة المستخدم',
            ],
          },
          {
            id: 'p-8',
            num: '08',
            title: 'حقوقك وخياراتك',
            lead: 'قد يكون لك الحق في:',
            items: [
              'الوصول إلى بياناتك الشخصية',
              'تصحيح المعلومات الخاطئة أو القديمة',
              'طلب حذف بياناتك ("الحق في النسيان")',
              'الاعتراض على معالجة البيانات أو تقييدها',
              'طلب نسخة من بياناتك بصيغة قابلة للنقل',
            ],
            footerNote: 'لتمارس أي من هذه الحقوق، تواصل معنا على:',
            footerEmail: 'privacy@milaserv.com',
          },
          {
            id: 'p-9',
            num: '09',
            title: 'التواصل معنا',
            contact: {
              department: 'مسؤول الخصوصية – Milaserv',
              location: 'المنصورة، مصر',
              email: 'privacy@milaserv.com',
              phone: '+201055577579',
            },
          },
          {
            id: 'p-10',
            num: '10',
            title: 'تحديثات السياسة',
            text: 'قد نحدّث هذه السياسة دورياً لتعكس تغييرات الممارسات أو الالتزامات القانونية، وسيتم نشر النسخة المحدثة على هذه الصفحة مع تاريخ السريان.',
          },
        ],
      },
      terms: {
        pageTitle: 'شروط الخدمة | Milaserv',
        heading: 'شروط الخدمة – Milaserv',
        intro:
          'مرحبًا بك في Milaserv. تحكم هذه الشروط ("الشروط") وصولك واستخدامك لموقعنا، وخدماتنا، وبوابة العملاء، وأي تواصل مرتبط بها. باستخدامك لخدماتنا، فإنك توافق على الالتزام بهذه الشروط.',
        sections: [
          {
            id: 't-1',
            num: '01',
            title: 'من نحن',
            text: 'شركة خدمات خارجية مدارة من مصر، نقدم فرقًا مخصصة عن بُعد لدعم العملاء، المبيعات الهاتفية، التجارة الإلكترونية، التصميم، CRM، SEO، وضمان الجودة.',
          },
          {
            id: 't-2',
            num: '02',
            title: 'الأهلية',
            lead: 'باستخدام خدماتنا، تؤكد أنك:',
            items: [
              'تبلغ 18 عامًا أو أكثر',
              'مخول لتمثيل مؤسستك',
              'ملتزم بجميع القوانين واللوائح المعمول بها',
            ],
          },
          {
            id: 't-3',
            num: '03',
            title: 'نطاق الخدمات',
            items: [
              'توظيف وإعداد فرق خارجية',
              'إدارة مستمرة وتقديم تقارير الأداء',
              'استخدام بوابة Milaserv لعرض الأداء والتعاون',
              'تفاصيل الخدمة موضحة في الاقتراح الموقع، SLA، أو وثيقة النطاق',
            ],
          },
          {
            id: 't-4',
            num: '04',
            title: 'الفواتير والمدفوعات',
            items: [
              'جميع الأسعار وشروط الدفع موضحة في العقد أو العرض',
              'إصدار الفواتير عادةً شهريًا مقدمًا',
              'التأخر في الدفع قد يؤدي إلى تعليق الخدمة',
              'الأعمال الإضافية خارج النطاق قد تُفرض برسوم إضافية بموافقة العميل',
            ],
          },
          {
            id: 't-5',
            num: '05',
            title: 'السرية',
            items: [
              'الالتزام بالحفاظ على سرية المعلومات التجارية أو الداخلية',
              'جميع أعضاء الفريق يوقعون على NDA',
              'العملاء ملزمون بمعاملة أدوات وعمليات Milaserv بسرية مماثلة',
            ],
          },
          {
            id: 't-6',
            num: '06',
            title: 'مسؤوليات العميل',
            items: [
              'توفير الوصول إلى الأدوات والبيانات في الوقت المناسب',
              'تقديم تعليمات واضحة، بروتوكولات التصعيد، وSOP عند الحاجة',
              'تحديد نقطة اتصال رئيسية للموافقات وحل المشكلات',
              'استخدام البوابة أو قنوات التواصل المخصصة لإدارة المهام',
            ],
          },
          {
            id: 't-7',
            num: '07',
            title: 'الإنهاء',
            items: [
              'يمكن لأي طرف إنهاء الخدمة بإشعار كتابي قبل 30 يومًا',
              'Milaserv قد تنهي الخدمة فورًا في حال سوء الاستخدام، الاحتيال، أو عدم الدفع',
              'عند الإنهاء، سيتم سحب الوصول إلى الأنظمة والتقارير',
            ],
          },
          {
            id: 't-8',
            num: '08',
            title: 'الملكية الفكرية',
            items: [
              'جميع الأعمال التي تنتجها فرق Milaserv ضمن نطاقك تصبح ملكك بعد الدفع الكامل',
              'Milaserv تحتفظ بحق استخدام البيانات المجهولة لأغراض تحسين الجودة',
            ],
          },
          {
            id: 't-9',
            num: '09',
            title: 'التعديلات',
            text: 'قد نقوم بتحديث الشروط من وقت لآخر، والاستخدام المستمر يعني قبولك للتعديلات.',
          },
          {
            id: 't-10',
            num: '10',
            title: 'تحديد المسؤولية',
            items: [
              'لا تتحمل Milaserv أي أضرار غير مباشرة أو تبعية',
              'لا نضمن نتائج المبيعات أو نمو الأعمال، لكننا ندعم تحقيقها',
              'مسؤوليتنا عن أي مطالبة لا تتجاوز المبلغ المدفوع في آخر شهرين',
            ],
          },
          {
            id: 't-11',
            num: '11',
            title: 'القانون الحاكم',
            items: [
              'تخضع هذه الشروط لقوانين جمهورية مصر العربية',
              'أي نزاعات تكون تحت اختصاص محاكم المنصورة الحصري',
            ],
          },
          {
            id: 't-12',
            num: '12',
            title: 'التواصل',
            contact: {
              department: 'القسم القانوني – Milaserv',
              location: 'المنصورة، مصر',
              email: 'legal@milaserv.com',
            },
          },
        ],
      },
    },
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    eyebrow: 'LEGAL & PRIVACY',
    title: 'Privacy Policy & Terms of Service',
    subtitle: 'At Milaserv, we are committed to transparency, data protection, and clear operational governance for all clients and visitors.',
    crumbsHome: 'Home',
    crumbsCurrent: 'Privacy Policy & Terms',
    tocTitle: 'On This Page',
    tabs: [
      { id: 'privacy', icon: 'bi-shield-lock', label: 'Privacy Policy' },
      { id: 'terms', icon: 'bi-file-earmark-text', label: 'Terms of Service' },
    ],
    documents: {
      privacy: {
        pageTitle: 'Privacy Policy | Milaserv',
        heading: 'Privacy Policy – Milaserv',
        intro:
          'At Milaserv, we are committed to respecting and protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website, communicate with our team, or use our services. By using our website (www.milaserv.com) or engaging with Milaserv as a client, you agree to the terms outlined in this policy.',
        sections: [
          {
            id: 'p-1',
            num: '01',
            title: 'Who We Are',
            text: 'Milaserv is a B2B offshore managed services provider headquartered in Egypt, delivering customer service, telesales, e-commerce operations, content, and design teams to clients across the GCC and beyond.',
          },
          {
            id: 'p-2',
            num: '02',
            title: 'Information We Collect',
            subsections: [
              {
                heading: '2.1 Information You Provide to Us:',
                items: [
                  'Name, company name, job title',
                  'Email address and phone number',
                  'Business details or service requirements',
                  'Communication content (emails, forms, messages)',
                  'Files or documents shared through the portal',
                ],
              },
              {
                heading: '2.2 Information Collected Automatically:',
                items: [
                  'IP address and browser type',
                  'Device type and operating system',
                  'Pages visited on our website',
                  'Time and date of visits',
                  'Referral source (e.g., LinkedIn, Google)',
                ],
              },
              {
                heading: '2.3 Client Portal & Account Usage:',
                items: [
                  'Login activity and user actions',
                  'Uploaded files and usage logs',
                  'Task and message history (for clients only)',
                ],
              },
            ],
          },
          {
            id: 'p-3',
            num: '03',
            title: 'How We Use Your Information',
            lead: 'We use your data to:',
            items: [
              'Respond to inquiries and provide requested services',
              'Send proposals, contracts, and onboarding documentation',
              'Set up client teams, workflows, and reporting tools',
              'Deliver performance updates and client communication',
              'Improve our website, services, and marketing campaigns',
              'Ensure platform security and legal compliance',
            ],
            highlight: 'We never sell or rent your personal information to third parties.',
          },
          {
            id: 'p-4',
            num: '04',
            title: 'How We Protect Your Information',
            lead: 'We implement strong administrative, physical, and technical safeguards to protect your data, including:',
            items: [
              'Secure cloud infrastructure (e.g., AWS, Google Cloud)',
              'End-to-end encryption of sensitive information',
              'Two-factor authentication (2FA) for client portal access',
              'Role-based access controls and activity logging',
              'Staff NDAs and GRC (Governance, Risk, Compliance) protocols',
            ],
          },
          {
            id: 'p-5',
            num: '05',
            title: 'Data Storage & International Transfers',
            text: 'Your data may be stored on servers located in Egypt or other secure cloud regions, depending on your location and service usage. If you are located in the GCC or EU, we ensure any data transfers meet applicable cross-border data protection requirements.',
          },
          {
            id: 'p-6',
            num: '06',
            title: 'Who We Share Data With',
            lead: 'We may share data only when necessary and only with:',
            items: [
              'Authorized Milaserv employees and contractors',
              'Cloud storage or CRM platforms (Google Drive, HubSpot)',
              'Legal authorities, only when required by law',
              'Third-party partners assisting with client success (under NDA)',
            ],
            highlight: 'We do not share data with advertising networks or data brokers.',
          },
          {
            id: 'p-7',
            num: '07',
            title: 'Email, Communications & Cookies',
            subsections: [
              {
                heading: '7.1 Emails & Contact:',
                items: [
                  'By submitting a contact form or booking a call, you may receive service-related emails, updates, or follow-ups. You can opt out of non-essential communications at any time.',
                ],
              },
              {
                heading: '7.2 Cookies:',
                items: [
                  'We use cookies for analytics, session management, and improving your site experience. You can manage cookie preferences through your browser settings.',
                ],
              },
            ],
          },
          {
            id: 'p-8',
            num: '08',
            title: 'Your Rights & Choices',
            lead: 'Depending on your location, you may have the right to:',
            items: [
              'Access your personal data',
              'Correct inaccurate or outdated information',
              'Request deletion of your data ("right to be forgotten")',
              'Object to or restrict data processing',
              'Request a portable copy of your data',
            ],
            footerNote: 'To exercise any of these rights, contact us at:',
            footerEmail: 'privacy@milaserv.com',
          },
          {
            id: 'p-9',
            num: '09',
            title: 'Contact Us',
            contact: {
              department: 'Privacy Officer – Milaserv',
              location: 'Mansoura, Egypt',
              email: 'privacy@milaserv.com',
              phone: '+20 1055577579',
            },
          },
          {
            id: 'p-10',
            num: '10',
            title: 'Policy Updates',
            text: 'We may update this policy periodically to reflect changes in our practices or legal obligations. The updated version will be posted on this page with the revised effective date. We encourage you to review this policy regularly.',
          },
        ],
      },
      terms: {
        pageTitle: 'Terms of Service | Milaserv',
        heading: 'Terms of Service – Milaserv',
        intro:
          'Welcome to Milaserv. These Terms of Service ("Terms") govern your access to and use of our website, services, client portal, and any associated communications. By using our services or visiting our site, you agree to be bound by these Terms. If you do not agree, please refrain from using our platform or services.',
        sections: [
          {
            id: 't-1',
            num: '01',
            title: 'Who We Are',
            text: 'Milaserv is a managed offshore services company based in Egypt, providing customized remote teams to businesses across the GCC and beyond. We offer support in customer service, telesales, e-commerce operations, design, CRM, SEO, and QA.',
          },
          {
            id: 't-2',
            num: '02',
            title: 'Eligibility',
            lead: 'By using our services, you confirm that you:',
            items: [
              'Are at least 18 years old',
              'Are authorized to represent your organization',
              'Will comply with all applicable laws and regulations',
            ],
          },
          {
            id: 't-3',
            num: '03',
            title: 'Scope of Services',
            lead: 'We provide the following under a signed service agreement:',
            items: [
              'Offshore team hiring and onboarding',
              'Ongoing management and performance reporting',
              'Use of the Milaserv Client Portal for performance visibility and collaboration',
              'Service specifics are detailed in the signed proposal, SLA, or scope document shared with each client',
            ],
          },
          {
            id: 't-4',
            num: '04',
            title: 'Billing & Payments',
            items: [
              'All pricing and payment terms are outlined in your contract or quote',
              'Invoices are typically issued monthly in advance',
              'Late payments may result in service delays or suspension',
              'Additional work outside of scope (e.g., urgent campaigns, script creation) may incur extra charges with client approval',
            ],
          },
          {
            id: 't-5',
            num: '05',
            title: 'Confidentiality',
            text: 'We commit to maintaining the confidentiality of any business, client, or internal information shared during our collaboration. All team members sign strict NDAs and are trained in secure handling of sensitive data. Clients are expected to treat Milaserv processes and internal tools with the same discretion.',
          },
          {
            id: 't-6',
            num: '06',
            title: 'Client Responsibilities',
            items: [
              'Provide timely access to relevant tools, credentials, and documentation',
              'Offer clear instructions, escalation protocols, and SOPs when needed',
              'Designate a primary point of contact for approvals and issue resolution',
              'Use the portal or assigned communication channels for task management',
            ],
          },
          {
            id: 't-7',
            num: '07',
            title: 'Termination',
            text: 'Services are typically offered on a monthly or quarterly basis. Either party may terminate with 30 days written notice. Milaserv may terminate immediately in the event of abuse, fraud, or non-payment. Upon termination, access to systems, dashboards, and reports will be revoked.',
          },
          {
            id: 't-8',
            num: '08',
            title: 'Intellectual Property',
            items: [
              'All work produced by Milaserv teams (e.g., designs, reports, content) under your scope is your intellectual property upon full payment, unless otherwise agreed',
              'Milaserv retains the right to use anonymized performance metrics for internal benchmarking and quality improvement',
            ],
          },
          {
            id: 't-9',
            num: '09',
            title: 'Modifications',
            text: 'Milaserv may update these Terms from time to time. Continued use of our services after changes are posted constitutes your acceptance of the revised Terms.',
          },
          {
            id: 't-10',
            num: '10',
            title: 'Limitation of Liability',
            lead: 'To the fullest extent permitted by law:',
            items: [
              'Milaserv is not liable for any indirect, incidental, or consequential damages',
              'We do not guarantee sales outcomes or business growth — though we work hard to support them',
              'Our liability for any claim will not exceed the amount paid by the client in the previous 2 months',
            ],
          },
          {
            id: 't-11',
            num: '11',
            title: 'Governing Law',
            items: [
              'These Terms are governed by the laws of Egypt',
              'Any disputes shall be subject to the exclusive jurisdiction of courts located in Mansoura, Egypt',
            ],
          },
          {
            id: 't-12',
            num: '12',
            title: 'Contact',
            contact: {
              department: 'Legal Department – Milaserv',
              location: 'Mansoura, Egypt',
              email: 'legal@milaserv.com',
            },
          },
        ],
      },
    },
  },
};

export default function PrivacyPolicyPage({ initialLang, defaultTab = 'privacy' }) {
  const { pathname, hash } = useLocation();
  const resolvedLang =
    initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/')
      ? 'en'
      : 'ar';

  const [activeTab, setActiveTab] = useState(
    defaultTab === 'terms' || hash === '#terms' || pathname.includes('terms')
      ? 'terms'
      : 'privacy'
  );

  useEffect(() => {
    if (defaultTab === 'terms' || hash === '#terms' || pathname.includes('terms')) {
      setActiveTab('terms');
    } else if (defaultTab === 'privacy' && !pathname.includes('terms')) {
      setActiveTab('privacy');
    }
  }, [defaultTab, hash, pathname]);

  const data = LEGAL_CONTENT[resolvedLang];
  const doc = data.documents[activeTab];

  useEffect(() => {
    document.title = doc.pageTitle;
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.dir;
  }, [data.lang, data.dir, doc.pageTitle]);

  return (
    <div dir={data.dir} lang={data.lang} className="faq-page legal-page">
      {/* ================= LIGHT CORPORATE HEADER ================= */}
      <section className="faq-hero legal-hero" id="top">
        <div className="faq-topo-layer" aria-hidden="true" />
        <div className="container position-relative">
          <nav className="legal-crumbs" aria-label={resolvedLang === 'ar' ? 'مسار التصفح' : 'Breadcrumb'}>
            <ol>
              <li>
                <Link to={resolvedLang === 'en' ? '/en' : '/'}>{data.crumbsHome}</Link>
              </li>
              <li>
                <span aria-current="page">{data.crumbsCurrent}</span>
              </li>
            </ol>
          </nav>

          <span className="faq-eyebrow-pill">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{data.eyebrow}</span>
          </span>

          <h1 className="faq-hero__title mt-3">{data.title}</h1>
          <p className="faq-hero__subtitle">{data.subtitle}</p>

          {/* Document Switcher (Privacy Policy / Terms of Service) */}
          <div className="legal-tabs" role="tablist" aria-label={data.title}>
            {data.tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`faq-filter-chip legal-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={`bi ${tab.icon}`} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LEGAL BODY WITH STICKY INDEX ================= */}
      <section className="section legal-body">
        <div className="container">
          <div className="legal-layout">
            {/* Sticky Quick-Jump Index */}
            <aside className="legal-toc" aria-label={data.tocTitle}>
              <div className="legal-toc__card">
                <h2 className="legal-toc__title">{data.tocTitle}</h2>
                <ul>
                  {doc.sections.map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`}>
                        <span className="legal-toc__num">{sec.num}</span>
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Main Document Cards */}
            <div className="legal-content" role="tabpanel">
              <div className="legal-intro-card">
                <h2>{doc.heading}</h2>
                <p>{doc.intro}</p>
              </div>

              <div className="legal-sections">
                {doc.sections.map((sec) => (
                  <article className="legal-card" id={sec.id} key={sec.id}>
                    <header className="legal-card__head">
                      <span className="legal-card__num">{sec.num}</span>
                      <h3>{sec.title}</h3>
                    </header>

                    <div className="legal-card__body">
                      {sec.text && <p>{sec.text}</p>}
                      {sec.lead && <p className="legal-card__lead">{sec.lead}</p>}

                      {sec.items && (
                        <ul className="legal-list">
                          {sec.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}

                      {sec.subsections && (
                        <div className="legal-subsections">
                          {sec.subsections.map((sub) => (
                            <div className="legal-subblock" key={sub.heading}>
                              <h4>{sub.heading}</h4>
                              <ul className="legal-list">
                                {sub.items.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.highlight && (
                        <div className="legal-callout">
                          <i className="bi bi-shield-check" aria-hidden="true" />
                          <span>{sec.highlight}</span>
                        </div>
                      )}

                      {sec.footerNote && (
                        <p className="legal-footer-note">
                          {sec.footerNote}{' '}
                          <a href={`mailto:${sec.footerEmail}`}>{sec.footerEmail}</a>
                        </p>
                      )}

                      {sec.contact && (
                        <div className="legal-contact-box">
                          <div className="legal-contact-row">
                            <i className="bi bi-building" aria-hidden="true" />
                            <strong>{sec.contact.department}</strong>
                          </div>
                          <div className="legal-contact-row">
                            <i className="bi bi-geo-alt" aria-hidden="true" />
                            <span>{sec.contact.location}</span>
                          </div>
                          <div className="legal-contact-row">
                            <i className="bi bi-envelope" aria-hidden="true" />
                            <a href={`mailto:${sec.contact.email}`} dir="ltr">
                              {sec.contact.email}
                            </a>
                          </div>
                          {sec.contact.phone && (
                            <div className="legal-contact-row">
                              <i className="bi bi-telephone" aria-hidden="true" />
                              <a                               href={`tel:${sec.contact.phone.replace(/\s/g, '')}`} dir="ltr">
                                {sec.contact.phone}
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}