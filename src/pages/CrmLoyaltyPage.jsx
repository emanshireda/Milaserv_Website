import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'إدارة علاقات العملاء وبرامج الولاء للمنشآت الصحية | ميلاسيرف',
    crumbs: [
      { label: 'الرئيسية', to: '/' },
      { label: 'خدماتنا', to: '/services' },
      { label: 'إدارة علاقات العملاء وبرامج الولاء', to: null },
    ],
    eyebrow: 'تواصل مستمر مع عملائك، وعلاقات طويلة المدى تدعم نمو منشأتك',
    title: 'إدارة علاقات العملاء وبرامج الولاء للمنشآت الصحية',
    lead: 'تساعدك ميلاسيرف على تنظيم إدارة علاقات العملاء وتشغيل برامج الولاء من خلال فرق متخصصة تعمل عن بُعد على أنظمة منشأتك، وفق إجراءات العمل وقنوات التواصل المعتمدة. نتولى إدارة بيانات العملاء، وتشغيل برامج المكافآت، وتنفيذ حملات التواصل والمتابعة، وقياس رضا العملاء ومؤشرات الاحتفاظ بهم دون الحاجة إلى إنشاء فريق داخلي إضافي.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'تواصل معنا',

    scopeTag: 'نطاق العمل',
    scopeTitle: 'كيف ندعم إدارة علاقات العملاء وبرامج الولاء في منشأتك؟',
    scopeSubtitle: 'نقدم حلولًا تشغيلية تغطي مراحل إدارة العلاقة مع العميل، من تنظيم بياناته وتحديد احتياجاته إلى تشغيل برامج الولاء ومتابعة تفاعله مع خدمات منشأتك.',
    capabilities: [
      {
        icon: 'bi-database-check',
        title: 'إدارة بيانات العملاء وتصنيفهم',
        desc: 'تنظيم بيانات العملاء وتحديثها على نظام إدارة علاقات العملاء (CRM) المستخدم لدى منشأتك، وتصنيفهم إلى شرائح وفق البيانات المتاحة وأنماط التفاعل، بما يساعد على تنظيم التواصل وتخصيص الرسائل بما يتناسب مع احتياجات كل شريحة.',
      },
      {
        icon: 'bi-award',
        title: 'تشغيل برامج الولاء والمكافآت',
        desc: 'إدارة برامج الولاء الحالية، بما يشمل تسجيل العملاء، ومتابعة أرصدة النقاط والمكافآت، وتنظيم عمليات الاستبدال والاستفسارات المرتبطة بها، وفق شروط البرنامج والسياسات المعتمدة. كما يمكن دعم إعداد برامج جديدة وفق طبيعة نشاط المنشأة ونطاق الخدمة المتفق عليه.',
      },
      {
        icon: 'bi-calendar2-heart',
        title: 'تنفيذ حملات الاحتفاظ بالعملاء',
        desc: 'تنظيم حملات التواصل مع العملاء الحاليين، مثل التذكير بالمواعيد والمتابعات الدورية وإعادة صرف الأدوية وفق التعليمات المعتمدة، بما يساعد على استمرار التواصل وتسهيل استفادة العملاء من خدمات المنشأة.',
      },
      {
        icon: 'bi-arrow-repeat',
        title: 'استعادة التواصل مع العملاء السابقين',
        desc: 'تنفيذ حملات تواصل مع العملاء الذين انقطع تعاملهم مع المنشأة، بهدف فهم احتياجاتهم الحالية، والتعريف بالخدمات المناسبة لهم، وتشجيعهم على تجديد التعامل مع المنشأة وفق ضوابط التواصل والموافقات المعتمدة.',
      },
      {
        icon: 'bi-chat-square-heart',
        title: 'متابعة رضا العملاء وملاحظاتهم',
        desc: 'جمع تقييمات العملاء وملاحظاتهم عبر قنوات التواصل المتفق عليها، وتصنيفها ومتابعة الحالات التي تحتاج إلى معالجة مع الأقسام المختصة، بما يساعد على تحديد المشكلات المتكررة وفرص تطوير تجربة العملاء.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'قياس الأداء وإعداد التقارير',
        desc: 'متابعة مؤشرات إدارة علاقات العملاء وبرامج الولاء، مثل معدلات الاحتفاظ بالعملاء، والتفاعل مع حملات التواصل، ونمو عضويات برامج الولاء، مع إعداد تقارير دورية توضح النتائج وفرص التحسين.',
      },
    ],

    whyTag: 'لماذا ميلاسيرف؟',
    whyTitle: 'لماذا تختار ميلاسيرف لإدارة علاقات العملاء وبرامج الولاء؟',
    whyItems: [
      {
        icon: 'bi-people',
        title: 'فريق متخصص دون أعباء التوظيف الداخلي',
        desc: 'نتولى اختيار الكفاءات وتدريبها وإدارة عملياتها اليومية وفق احتياجات منشأتك، مما يخفف أعباء إنشاء فريق داخلي إضافي لإدارة علاقات العملاء وبرامج الولاء.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'تشغيل يتوافق مع أنظمتك وإجراءاتك',
        desc: 'يعمل الفريق على نظام CRM وقنوات التواصل المستخدمة لدى منشأتك، بعد تحديد الصلاحيات المطلوبة والتدريب على السياسات وإجراءات العمل المعتمدة.',
      },
      {
        icon: 'bi-bullseye',
        title: 'تواصل منظم وفق احتياجات العملاء',
        desc: 'نعتمد على تصنيف العملاء والبيانات المتاحة لتنظيم حملات التواصل والمتابعة، بما يساعد على تقديم رسائل أكثر ملاءمة وتحسين استمرارية العلاقة مع العملاء.',
      },
      {
        icon: 'bi-speedometer2',
        title: 'متابعة واضحة للأداء عبر Mila360',
        desc: 'تابع مؤشرات الأداء والتقارير التشغيلية المتفق عليها عبر نظام Mila360، بما يمنحك رؤية أوضح لنتائج الحملات وبرامج الولاء وأنشطة الاحتفاظ بالعملاء.',
      },
      {
        icon: 'bi-sliders',
        title: 'مرونة تواكب احتياجات منشأتك',
        desc: 'يمكن تعديل حجم الفريق ونطاق مهامه وفق تطور برامج الولاء وحجم العملاء واحتياجات التشغيل، بناءً على الموارد المتاحة والاتفاق المعتمد.',
      },
    ],

    workflowTag: 'آلية العمل',
    workflowTitle: 'كيف نبدأ إدارة علاقات العملاء وبرامج الولاء في منشأتك؟',
    workflowSubtitle: 'نتبع خطوات تشغيل واضحة، تبدأ بدراسة احتياجات منشأتك وتنتهي بمتابعة الأداء وتطوير أنشطة التواصل وبرامج الولاء.',
    onboarding: [
      {
        icon: 'bi-clipboard2-data',
        title: 'تحديد الاحتياجات وأهداف التشغيل',
        desc: 'نراجع طبيعة نشاط منشأتك وشرائح العملاء وبرامج الولاء الحالية وقنوات التواصل، ثم نحدد المهام المطلوبة ومؤشرات الأداء ونطاق الخدمة.',
      },
      {
        icon: 'bi-person-badge',
        title: 'تجهيز الفريق وتدريبه',
        desc: 'نختار الكفاءات المناسبة وندربها على خدمات منشأتك ونظام إدارة علاقات العملاء وسياسات برامج الولاء وإجراءات التواصل والمتابعة المعتمدة.',
      },
      {
        icon: 'bi-gear-wide-connected',
        title: 'إعداد إجراءات العمل وحملات التواصل',
        desc: 'نحدد آليات تحديث البيانات وتصنيف العملاء وتنفيذ الحملات وإدارة المكافآت، مع توضيح مسؤوليات الفريق ومسارات المتابعة والتصعيد.',
      },
      {
        icon: 'bi-play-circle',
        title: 'بدء التشغيل ومتابعة الجودة',
        desc: 'يبدأ الفريق تنفيذ المهام وفق الخطة المعتمدة، مع متابعة جودة التواصل ونتائج الحملات وبرامج الولاء، وإعداد التقارير التشغيلية الدورية.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'مراجعة النتائج وتطوير الأداء',
        desc: 'نراجع مؤشرات الأداء معك بصورة منتظمة لتحديد فرص تحسين التواصل وأنشطة الاحتفاظ بالعملاء، مع إمكانية تعديل نطاق المهام وحجم الفريق وفق احتياجات منشأتك.',
      },
    ],

    kpisTag: 'مؤشرات الأداء عبر Mila360',
    kpisTitle: 'ما مؤشرات الأداء التي نتابعها معك؟',
    kpisSubtitle: 'نحدد مؤشرات الأداء وفق طبيعة نشاط منشأتك وأهداف برامج الولاء والتواصل، وتظهر النتائج المتفق عليها ضمن تقارير Mila360 الدورية:',
    kpis: [
      {
        icon: 'bi-arrow-repeat',
        metric: 'معدل الاحتفاظ بالعملاء',
        measure: 'قياس نسبة العملاء الذين يستمرون في التعامل مع المنشأة خلال فترة محددة.',
      },
      {
        icon: 'bi-hand-thumbs-up',
        metric: 'معدل تفاعل العملاء',
        measure: 'متابعة استجابة العملاء لحملات التواصل والرسائل الموجهة إليهم.',
      },
      {
        icon: 'bi-person-plus',
        metric: 'نمو عضويات برامج الولاء',
        measure: 'قياس عدد العملاء المنضمين إلى البرنامج خلال فترة محددة.',
      },
      {
        icon: 'bi-gift',
        metric: 'معدل استخدام المكافآت',
        measure: 'متابعة عمليات الاستبدال مقارنة بالمكافآت أو النقاط المؤهلة للاستخدام.',
      },
      {
        icon: 'bi-star',
        metric: 'رضا العملاء',
        measure: 'متابعة نتائج التقييمات والملاحظات الواردة عبر قنوات التواصل المعتمدة.',
      },
      {
        icon: 'bi-person-check',
        metric: 'معدل إعادة تنشيط العملاء',
        measure: 'قياس نسبة العملاء الذين عادوا للتفاعل أو التعامل مع المنشأة بعد حملات إعادة التواصل.',
      },
    ],

    sectorsTag: 'القطاعات الصحية',
    sectorsTitle: 'حلول إدارة علاقات العملاء وبرامج الولاء لمختلف قطاعات الرعاية الصحية',
    sectorsSubtitle: 'تقدم ميلاسيرف حلول إدارة علاقات العملاء للمنشآت الصحية التي تحتاج إلى تنظيم التواصل المستمر مع عملائها وتشغيل برامج الولاء والمتابعة، مع مراعاة اختلاف طبيعة الخدمات والمتطلبات التشغيلية لكل قطاع.',
    sectors: [
      {
        icon: 'bi-capsule',
        label: 'الصيدليات وسلاسل الصيدليات',
        desc: 'تشغيل برامج الولاء والمكافآت، وإدارة بيانات العملاء، وتنظيم التواصل بشأن المنتجات والخدمات المسموح بالترويج لها، والتذكير بإعادة صرف الأدوية وفق التعليمات والضوابط المعتمدة.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-hospital',
        label: 'المستشفيات والمجمعات الطبية',
        desc: 'تنظيم التواصل مع المرضى، وتذكيرهم بالمواعيد المعتمدة، وجمع تقييماتهم وملاحظاتهم، ومتابعة الطلبات المتعلقة بتجربة الخدمة مع الأقسام المختصة.',
        img: 'Images/hospital.jpg',
      },
      {
        icon: 'bi-heart-pulse',
        label: 'العيادات والمراكز الطبية',
        desc: 'إدارة التواصل الدوري مع المرضى، ومتابعة المواعيد والتذكيرات، وتنظيم بيانات التواصل وتقييمات الخدمة وفق الإجراءات المعتمدة لدى المنشأة.',
        img: 'Images/Clinic.webp',
      },
      {
        icon: 'bi-eyedropper',
        label: 'المختبرات الطبية',
        desc: 'تنظيم التواصل مع العملاء، ومتابعة تقييمات الخدمة وملاحظاتهم، وتنفيذ أنشطة التواصل والاحتفاظ بالعملاء وفق طبيعة الخدمات والضوابط المعتمدة.',
        img: 'Images/lab.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'منصات الرعاية الصحية',
        desc: 'إدارة علاقات المستخدمين، وتشغيل برامج الولاء والمكافآت، وتنفيذ حملات التواصل الموجهة، ومتابعة تفاعل المستخدمين مع خدمات المنصة.',
        img: 'Images/platforms.jpg',
      },
    ],
    complianceNote: 'تُنفذ جميع الأنشطة ضمن نطاق المسؤوليات المتفق عليه، مع الالتزام بسياسات الخصوصية ومتطلبات حماية البيانات وضوابط التواصل والتسويق المعمول بها في كل قطاع.',

    faqTitle: 'الأسئلة الشائعة عن إدارة علاقات العملاء وبرامج الولاء',
    faqSubtitle: 'إجابات واضحة حول الفرق بين إدارة علاقات العملاء وخدمة العملاء، وتشغيل برامج الولاء، والعمل على نظام CRM، وحماية البيانات.',
    faqs: [
      {
        q: 'ما الفرق بين إدارة علاقات العملاء وخدمة العملاء؟',
        a: 'تركز خدمة العملاء على استقبال الاستفسارات والطلبات ومعالجتها، بينما تهدف إدارة علاقات العملاء إلى تنظيم التواصل المستمر مع العملاء وفهم احتياجاتهم ومتابعة تفاعلهم، من خلال إدارة البيانات وحملات الاحتفاظ وبرامج الولاء وفق نطاق الخدمة المتفق عليه.',
      },
      {
        q: 'هل يمكن لميلاسيرف تشغيل برامج الولاء الحالية لدى منشأتي؟',
        a: 'نعم، يمكن للفريق إدارة برامج الولاء القائمة، بما يشمل تسجيل الأعضاء ومتابعة النقاط والمكافآت وعمليات الاستبدال، وفق نظام البرنامج وسياساته المعتمدة. كما يمكن دعم إعداد برامج جديدة بعد تحديد المتطلبات ونطاق الخدمة.',
      },
      {
        q: 'ما قنوات التواصل المستخدمة في إدارة علاقات العملاء؟',
        a: 'يعمل الفريق عبر القنوات المتفق عليها، مثل المكالمات الهاتفية وواتساب والبريد الإلكتروني والمنصات الرقمية، وفق أنظمة منشأتك وسياسات التواصل والموافقات المطلوبة.',
      },
      {
        q: 'كيف يتم تخصيص فريق إدارة علاقات العملاء لمنشأتي؟',
        a: 'نبدأ بدراسة طبيعة نشاطك واحتياجات العملاء ونطاق المهام المطلوبة، ثم نجهّز فريقًا يعمل عن بُعد من مقر ميلاسيرف في مصر، وندربه على أنظمتك وإجراءاتك قبل بدء التشغيل.',
      },
      {
        q: 'هل يمكن للفريق العمل على نظام CRM المستخدم لدينا؟',
        a: 'نعم، يمكن للفريق العمل على نظام إدارة علاقات العملاء المستخدم لدى منشأتك، بعد تحديد الصلاحيات اللازمة ومتطلبات التكامل والتدريب وفق نطاق الخدمة المتفق عليه.',
      },
      {
        q: 'كيف يمكن متابعة نتائج برامج الولاء وحملات الاحتفاظ بالعملاء؟',
        a: 'من خلال مؤشرات الأداء والتقارير التشغيلية المتفق عليها، مثل نمو عضويات برامج الولاء ومعدلات التفاعل والاحتفاظ بالعملاء، مع إمكانية متابعة النتائج عبر نظام Mila360.',
      },
      {
        q: 'هل يمكن تنفيذ حملات لإعادة التواصل مع العملاء السابقين؟',
        a: 'نعم، يمكن تنظيم حملات تواصل مع العملاء السابقين وفق شرائح وبيانات معتمدة، بهدف فهم احتياجاتهم وتجديد التواصل معهم، مع مراعاة الموافقات وضوابط التسويق والخصوصية المعمول بها.',
      },
      {
        q: 'كيف تتعامل ميلاسيرف مع بيانات العملاء؟',
        a: 'يعمل الفريق على الأنظمة المعتمدة لدى منشأتك، وفق صلاحيات الوصول المحددة لكل دور، مع الالتزام بإجراءات حماية البيانات وسياسات الخصوصية ونطاق استخدامها المتفق عليه.',
      },
      {
        q: 'هل يمكن تعديل حجم الفريق أو نطاق الخدمة بعد بدء التشغيل؟',
        a: 'نعم، يمكن مراجعة حجم الفريق والمهام المطلوبة مع تطور احتياجات منشأتك وبرامج الولاء، وفق الموارد المتاحة والترتيبات التشغيلية المتفق عليها.',
      },
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Healthcare CRM & Loyalty Programme Management | Milaserv',
    crumbs: [
      { label: 'Home', to: '/en' },
      { label: 'Our Services', to: '/en/services' },
      { label: 'Healthcare CRM & Loyalty Services', to: null },
    ],
    eyebrow: 'Build lasting customer relationships with a dedicated team',
    title: 'Healthcare CRM & Loyalty Services',
    lead: 'Milaserv provides dedicated remote teams to manage the ongoing work behind customer relationships and loyalty programmes. Working within your CRM, approved processes and communication channels, we organise customer data, administer rewards, run outreach and monitor satisfaction and retention—without building an additional internal team.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Contact Us',

    scopeTag: 'Service Scope',
    scopeTitle: 'What your dedicated team can manage',
    scopeSubtitle: 'From keeping customer records organised to following up on feedback, we manage the activities that support an ongoing relationship with your organisation.',
    capabilities: [
      {
        icon: 'bi-database-check',
        title: 'Customer data and segmentation',
        desc: 'Keep your CRM records organised and current. Our team updates customer information and builds segments from available data and interaction patterns, helping you tailor messages to the needs of different groups.',
      },
      {
        icon: 'bi-award',
        title: 'Loyalty and rewards administration',
        desc: 'We run existing programmes, covering member enrolment, points and reward balances, redemptions and related enquiries. Activities follow your programme rules and approved policies. We can also support the setup of a new programme once its requirements and service scope have been agreed.',
      },
      {
        icon: 'bi-calendar2-heart',
        title: 'Ongoing outreach and retention',
        desc: "Our team coordinates appointment reminders, routine follow-ups and prescription refill reminders in line with your approved instructions. These campaigns help maintain relevant contact and make it easier for customers to use your organisation's services.",
      },
      {
        icon: 'bi-arrow-repeat',
        title: 'Re-engagement campaigns',
        desc: 'Reconnect with customers whose relationship with your organisation has lapsed. Our team reaches out to understand their current needs, explain relevant services and encourage them to return, following approved contact rules and consent requirements.',
      },
      {
        icon: 'bi-chat-square-heart',
        title: 'Customer feedback and follow-up',
        desc: 'Bring customer feedback into a clear follow-up process. We collect and categorise ratings and comments through agreed channels and coordinate cases requiring action with the relevant departments, helping identify recurring issues and opportunities to improve the customer experience.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'Performance reporting',
        desc: 'Understand how your relationship and loyalty activities are performing. We track agreed indicators such as retention, campaign engagement and membership growth, and provide regular reports on results and opportunities for improvement.',
      },
    ],

    whyTag: 'Why Milaserv',
    whyTitle: 'Why healthcare organisations choose Milaserv for CRM & loyalty',
    whyItems: [
      {
        icon: 'bi-people',
        title: 'A team we recruit, train and manage',
        desc: 'Milaserv takes responsibility for selecting specialists, preparing them for your organisation and managing their daily work. You receive dedicated operational support without establishing an internal CRM and loyalty team.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'Built around your existing systems',
        desc: 'Your team works in the CRM and communication channels you already use, with access permissions defined and training completed on your policies and approved workflows.',
      },
      {
        icon: 'bi-bullseye',
        title: 'Outreach shaped by customer needs',
        desc: 'We use customer segments and available data to organise campaigns and follow-ups, helping make messages more relevant to each group and support an ongoing relationship.',
      },
      {
        icon: 'bi-speedometer2',
        title: 'Reporting through Mila360',
        desc: 'Review agreed performance indicators and operational reports through Mila360, including results from outreach campaigns, loyalty programmes and retention activities.',
      },
      {
        icon: 'bi-sliders',
        title: 'Room to adapt as requirements change',
        desc: 'Team size and responsibilities can be reviewed as your programmes, customer volumes and workloads evolve. Adjustments depend on available resources and the agreed operating arrangements.',
      },
    ],

    workflowTag: 'How We Start',
    workflowTitle: 'From your requirements to daily delivery',
    workflowSubtitle: 'Five clear steps from scoping your programmes to ongoing optimisation.',
    onboarding: [
      {
        icon: 'bi-clipboard2-data',
        title: 'Define the scope and goals',
        desc: "We review your organisation's services, customer segments, existing loyalty programmes and communication channels. Together, we agree the responsibilities, performance indicators and scope of support.",
      },
      {
        icon: 'bi-person-badge',
        title: 'Prepare your team',
        desc: 'We select suitable specialists and train them on your services, CRM, loyalty programme policies and approved communication and follow-up procedures.',
      },
      {
        icon: 'bi-gear-wide-connected',
        title: 'Set up the workflows',
        desc: 'We define how records will be updated, customers segmented, campaigns carried out and rewards administered. Responsibilities, follow-up processes and escalation routes are established before launch.',
      },
      {
        icon: 'bi-play-circle',
        title: 'Launch and monitor delivery',
        desc: 'The team begins work in line with the approved plan. We monitor communication quality, campaign and loyalty programme results, and provide regular operational reports.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Review and refine',
        desc: 'We review the agreed indicators with you regularly, identify ways to improve outreach and retention activities, and revisit team size or responsibilities as your requirements evolve.',
      },
    ],

    kpisTag: 'Mila360 Reporting',
    kpisTitle: 'Measure what matters to your programme',
    kpisSubtitle: "We agree indicators that reflect your organisation's activities and loyalty objectives. Agreed results are included in regular Mila360 reports:",
    kpis: [
      {
        icon: 'bi-arrow-repeat',
        metric: 'Customer retention rate',
        measure: 'The proportion of customers who continue their relationship with your organisation during a defined period.',
      },
      {
        icon: 'bi-hand-thumbs-up',
        metric: 'Customer engagement rate',
        measure: 'Customer responses to outreach campaigns and targeted messages.',
      },
      {
        icon: 'bi-person-plus',
        metric: 'Loyalty programme membership growth',
        measure: 'The number of new members joining during a defined period.',
      },
      {
        icon: 'bi-gift',
        metric: 'Reward redemption rate',
        measure: 'Redemptions relative to the rewards or points eligible for use.',
      },
      {
        icon: 'bi-star',
        metric: 'Customer satisfaction',
        measure: 'Ratings and feedback collected through approved channels.',
      },
      {
        icon: 'bi-person-check',
        metric: 'Customer reactivation rate',
        measure: 'The proportion of previously inactive customers who re-engage with your organisation or return to its services after re-engagement campaigns.',
      },
    ],

    sectorsTag: 'Healthcare Settings',
    sectorsTitle: 'Support shaped around your healthcare organisation',
    sectorsSubtitle: 'The way you communicate with customers depends on the services you provide. We adapt the operational scope to the needs and requirements of each healthcare setting.',
    sectors: [
      {
        icon: 'bi-capsule',
        label: 'Pharmacies and pharmacy chains',
        desc: 'Run loyalty and rewards programmes, maintain customer records and organise communications about products and services permitted for promotion. Prescription refill reminders follow your approved instructions and applicable controls.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-hospital',
        label: 'Hospitals and medical centres',
        desc: 'Coordinate patient communication, send appointment reminders through approved workflows, collect ratings and feedback, and coordinate follow-up on service-related requests with the relevant departments.',
        img: 'Images/hospital.jpg',
      },
      {
        icon: 'bi-heart-pulse',
        label: 'Clinics and medical practices',
        desc: 'Keep routine patient contact, appointment follow-ups and reminders organised, maintain contact records and track service ratings and feedback in line with your approved procedures.',
        img: 'Images/Clinic.webp',
      },
      {
        icon: 'bi-eyedropper',
        label: 'Medical laboratories',
        desc: 'Coordinate customer communication, monitor service ratings and feedback, and run engagement and retention activities appropriate to your services and the applicable requirements.',
        img: 'Images/lab.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'Healthcare platforms',
        desc: "Support ongoing user relationships through loyalty and rewards programmes, targeted outreach and engagement monitoring across your platform's services.",
        img: 'Images/platforms.jpg',
      },
    ],
    complianceNote: 'All activities remain within the agreed responsibilities and follow your privacy policies, data protection requirements and the applicable communication and marketing rules for your sector.',

    faqTitle: 'Frequently asked questions',
    faqSubtitle: 'Clear answers on CRM vs customer service, existing loyalty programmes, communication channels, and data protection.',
    faqs: [
      {
        q: 'How is customer relationship management different from customer service?',
        a: 'Customer service primarily handles enquiries and service requests. Customer relationship management focuses on the ongoing relationship: understanding customer needs, maintaining data, coordinating communication and running retention and loyalty activities within the agreed scope.',
      },
      {
        q: 'Can you manage a loyalty programme we already use?',
        a: "Yes. We can manage member enrolment, points and reward balances, and redemptions within your existing programme's rules and policies. We can also support the setup of a new programme once the requirements and service scope have been agreed.",
      },
      {
        q: 'Which communication channels can your team use?',
        a: 'We use the channels agreed with your organisation, including phone calls, WhatsApp, email and digital platforms. Communication follows your systems, approved policies and any required permissions and consents.',
      },
      {
        q: 'How do you build a team for our organisation?',
        a: "We review your business, customer needs and the responsibilities involved, then prepare a dedicated team to work remotely from Milaserv's office in Egypt. Team members are trained on your systems and procedures before the service begins.",
      },
      {
        q: 'Can your team work in our existing CRM?',
        a: 'Yes. We first confirm the necessary access permissions and any integration requirements, then train the team on your CRM within the agreed service scope.',
      },
      {
        q: 'How will we track loyalty and retention results?',
        a: 'Agreed performance indicators and operational reports show results such as membership growth, campaign engagement and customer retention. You can review the agreed results through Mila360.',
      },
      {
        q: 'Can you contact customers who have stopped engaging?',
        a: 'Yes. We can organise re-engagement campaigns using approved customer segments and data. Outreach aims to understand current needs and renew contact, subject to the required consents and applicable marketing and privacy rules.',
      },
      {
        q: 'How is customer information handled?',
        a: 'Our team works within your approved systems, with access defined for each role. Customer information is handled according to your data protection procedures, privacy policies and the purposes agreed for the service.',
      },
      {
        q: 'Can we change the team size or service scope after launch?',
        a: "Yes. We can review staffing and responsibilities as your organisation's needs and loyalty programmes evolve. Changes depend on resource availability and the operational arrangements agreed with your organisation.",
      },
    ],
  },
};

export default function CrmLoyaltyPage({ initialLang }) {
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
        style={{ '--hero-bg': 'url("https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1600&q=80")' }}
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
            <Link className="btn btn-glass btn-lg" to={resolvedLang === 'en' ? '/en/contact' : '/contact'}>
              {data.secondaryCta}
            </Link>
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

      <section className="svc-studio-section svc-studio-section--alt" id="why">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.whyTag}</span>
            <h2>{data.whyTitle}</h2>
          </div>

          <div className="svc-why-grid">
            {data.whyItems.map((item) => (
              <article className="svc-why-card" key={item.title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true">
                  <i className={`bi ${item.icon}`} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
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
                  <span className="ins-step-card__icon" aria-hidden="true">
                    <i className={`bi ${step.icon}`} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="kpis">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.kpisTag}</span>
            <h2>{data.kpisTitle}</h2>
            <p>{data.kpisSubtitle}</p>
          </div>

          <div className="ins-kpi-all-grid">
            {data.kpis.map((kpi) => (
              <div className="ins-kpi-item" key={kpi.metric} data-reveal>
                <div className="ins-kpi-item__head">
                  <span className="ins-kpi-item__icon" aria-hidden="true">
                    <i className={`bi ${kpi.icon}`} />
                  </span>
                  <h3>{kpi.metric}</h3>
                </div>
                <p>{kpi.measure}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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