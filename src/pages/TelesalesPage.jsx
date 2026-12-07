import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'فرق المبيعات الهاتفية للمنشآت | ميلاسيرف',
    crumbs: [
      { label: 'الرئيسية', to: '/' },
      { label: 'خدماتنا', to: '/services' },
      { label: 'فرق المبيعات الهاتفية', to: null },
    ],
    eyebrow: 'فرص بيعية تستحق المتابعة، وفريق متخصص يحوّل الاهتمام إلى خطوات فعلية',
    title: 'فرق المبيعات الهاتفية للمنشآت',
    lead: 'توفر ميلاسيرف فرق مبيعات هاتفية متخصصة تعمل كامتداد لفريقك التجاري، وتتولى التواصل مع العملاء المحتملين والحاليين، وتأهيل الفرص البيعية، ومتابعة العروض والطلبات والمواعيد وفق أهداف منشأتك وإجراءاتها. ومن خلال إدارة منظمة ومؤشرات أداء واضحة، ندعم جهود المبيعات دون الحاجة إلى إنشاء فريق داخلي إضافي.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'اطلب عرضًا مخصصًا',
    challengesTag: 'تحديات المبيعات',
    challengesTitle: 'تحديات تساعدك فرق المبيعات الهاتفية على تجاوزها',
    challenges: [
      {
        icon: 'bi-graph-down-arrow',
        title: 'فرص تضيع بسبب ضعف المتابعة',
        desc: 'قد يبدي العملاء المحتملون اهتمامًا بمنتجاتك أو خدماتك، لكن غياب المتابعة المنتظمة قد يؤدي إلى فقدان فرص كان من الممكن تطويرها إلى مبيعات.',
      },
      {
        icon: 'bi-clock-history',
        title: 'ضغط المهام على فريق المبيعات',
        desc: 'تستهلك المكالمات الأولية ومتابعة الاستفسارات وقتًا كان يمكن لفريقك تخصيصه للتفاوض وإدارة الفرص التجارية ذات الأولوية.',
      },
      {
        icon: 'bi-person-x',
        title: 'انقطاع التواصل مع العملاء السابقين',
        desc: 'قد تتراجع فرص التعامل المتكرر عندما ينقطع التواصل مع العملاء أو لا تتم متابعة احتياجاتهم بصورة منتظمة.',
      },
      {
        icon: 'bi-people',
        title: 'أعباء التوظيف والتوسع التشغيلي',
        desc: 'يتطلب بناء فريق داخلي استقطاب الكفاءات وتدريبها وإدارتها، مع الحاجة إلى تعديل الموارد خلال المواسم والحملات.',
      },
    ],
    scopeTag: 'نطاق الخدمة',
    scopeTitle: 'من التواصل الأول إلى متابعة الفرص البيعية',
    scopeSubtitle: 'نحدد مسؤوليات الفريق وفق أهدافك التجارية وإجراءاتك ونطاق الخدمة المتفق عليه.',
    capabilities: [
      {
        icon: 'bi-person-check',
        title: 'تأهيل العملاء المحتملين',
        desc: 'تنفيذ مكالمات أولية ومتابعة لفهم احتياجات العملاء وتقييم مدى ملاءمة منتجاتك أو خدماتك، ثم تحويل الفرص المؤهلة إلى فريق المبيعات المختص.',
      },
      {
        icon: 'bi-arrow-repeat',
        title: 'متابعة الفرص حتى اتخاذ القرار',
        desc: 'متابعة عروض الأسعار والطلبات والاستفسارات التجارية، والتعامل مع الأسئلة والاعتراضات وفق الرسائل والإجراءات المعتمدة.',
      },
      {
        icon: 'bi-bag-plus',
        title: 'البيع التكميلي والارتقاء بالمبيعات',
        desc: 'التواصل مع العملاء الحاليين للتعريف بمنتجات أو خدمات إضافية أو ترقيات مناسبة لاحتياجاتهم، وفق العروض والسياسات المعتمدة.',
      },
      {
        icon: 'bi-person-plus',
        title: 'إعادة التواصل مع العملاء السابقين',
        desc: 'تنفيذ تواصل مخطط لفهم احتياجات العملاء الذين توقفوا عن التعامل معك، وتجديد المحادثات التجارية والتعريف بالخدمات أو العروض المناسبة.',
      },
      {
        icon: 'bi-calendar2-check',
        title: 'حجز الاجتماعات ومتابعتها',
        desc: 'تنسيق الاجتماعات والاستشارات التجارية، وتأكيد الحجوزات وإرسال التذكيرات ومتابعتها وفق إجراءاتك المعتمدة.',
      },
      {
        icon: 'bi-journal-check',
        title: 'تحديث CRM وتقارير الأداء',
        desc: 'تحديث سجلات العملاء والفرص في نظام CRM، وتوثيق نتائج التواصل، وإعداد تقارير دورية عن النشاط ومؤشرات الأداء المتفق عليها.',
      },
    ],
    whyTag: 'لماذا ميلاسيرف؟',
    whyTitle: 'فريق مبيعات يعمل وفق أهدافك التجارية',
    whyItems: [
      {
        icon: 'bi-people',
        title: 'دعم متخصص دون توظيف إضافي',
        desc: 'نتولى استقطاب الفريق وتجهيزه وإدارة نشاطه اليومي، لتوفير قدرة مبيعات مخصصة دون إنشاء فريق داخلي إضافي.',
      },
      {
        icon: 'bi-signpost-split',
        title: 'تأهيل ومتابعة وتسليم واضح',
        desc: 'نحدد كيفية التواصل مع العملاء وتأهيل الفرص ومتابعتها وتسليمها، بما يساعد على تنظيم العمل وتقليل المتابعات الفائتة.',
      },
      {
        icon: 'bi-speedometer2',
        title: 'أداء قابل للقياس',
        desc: 'نتابع مؤشرات متفقًا عليها مثل حجم المكالمات ونسب الوصول والمواعيد المحجوزة ومعدلات التحويل.',
      },
      {
        icon: 'bi-chat-square-text',
        title: 'محادثات تعكس علامتك التجارية',
        desc: 'ندرب الفريق على الرسائل التجارية وأسلوب التواصل المعتمدين لديك، ونراجع جودة المكالمات لتحديد فرص التحسين.',
      },
      {
        icon: 'bi-sliders',
        title: 'مرونة مع الحملات والطلب',
        desc: 'يمكن مراجعة حجم الفريق ومسؤولياته عند تغير الحملات أو المواسم أو حجم النشاط، وفق الموارد والترتيبات المتفق عليها.',
      },
    ],
    workflowTag: 'آلية العمل',
    workflowTitle: 'كيف نجهز فريق المبيعات الهاتفية؟',
    workflowSubtitle: 'خطوات واضحة لمواءمة الفريق مع الجمهور المستهدف والرسائل والإجراءات المعتمدة لديك.',
    onboarding: [
      {
        icon: 'bi-bullseye',
        title: 'تحديد الجمهور والأهداف',
        desc: 'نحدد العملاء المستهدفين ونراجع المنتجات والخدمات والعروض، ثم نتفق على المسؤوليات ومؤشرات النجاح ونطاق العمل.',
      },
      {
        icon: 'bi-chat-left-text',
        title: 'إعداد النصوص وإجراءات المتابعة',
        desc: 'نعد نصوص المكالمات وإرشادات التعامل مع الاستفسارات والاعتراضات، ونحدد قواعد المتابعة والتصعيد وتسليم الفرص.',
      },
      {
        icon: 'bi-person-badge',
        title: 'اختيار الفريق وتدريبه',
        desc: 'نختار المختصين المناسبين وندربهم على منتجاتك وخدماتك وأسلوب علامتك التجارية والأنظمة المستخدمة قبل الإطلاق.',
      },
      {
        icon: 'bi-telephone-forward',
        title: 'بدء التشغيل ومراجعة الجودة',
        desc: 'يبدأ الفريق الأنشطة المتفق عليها مع متابعة جودة المكالمات ومؤشرات الأداء، وإتاحة التقارير التشغيلية عبر Mila360.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'تحسين النشاط وتعديل السعة',
        desc: 'نراجع النتائج لتطوير التواصل والاستهداف والمتابعة، ونتفق على أي تغييرات في حجم الفريق أو مسؤولياته حسب احتياجاتك.',
      },
    ],
    kpisTag: 'مؤشرات الأداء عبر Mila360',
    kpisTitle: 'تابع مؤشرات نشاط المبيعات الهاتفية',
    kpisSubtitle: 'نتفق على مؤشرات واضحة تساعدك على تقييم النشاط والنتائج التجارية وفق البيانات المتاحة:',
    kpis: [
      { icon: 'bi-telephone', metric: 'حجم المكالمات', measure: 'عدد المكالمات المنفذة خلال الفترة المتفق عليها.' },
      { icon: 'bi-person-lines-fill', metric: 'نسبة الوصول', measure: 'نسبة محاولات التواصل التي وصلت إلى العملاء المستهدفين.' },
      { icon: 'bi-calendar-check', metric: 'المواعيد المحجوزة', measure: 'عدد الاجتماعات والاستشارات التجارية التي تم حجزها.' },
      { icon: 'bi-arrow-left-right', metric: 'معدل التحويل', measure: 'نسبة الفرص التي انتقلت إلى المرحلة التالية وفق التعريف المتفق عليه.' },
      { icon: 'bi-currency-exchange', metric: 'قيمة المبيعات', measure: 'قيمة المبيعات التي يمكن نسبها إلى نشاط الفريق عند توفر البيانات.' },
    ],
    sectorsTag: 'القطاعات التي ندعمها',
    sectorsTitle: 'دعم المبيعات الهاتفية عبر قطاعات متعددة',
    sectorsSubtitle: 'نكيّف المسؤوليات مع الخدمات والعملاء ومتطلبات كل قطاع، ضمن النطاق وضوابط التواصل المعتمدة.',
    sectors: [
      {
        icon: 'bi-heart-pulse',
        label: 'شركات الأجهزة والمستلزمات الطبية',
        desc: 'متابعة الاستفسارات التجارية وعروض الأسعار وطلبات الشراء والتواصل مع العملاء المحتملين والحاليين.',
        img: 'Images/healthcare.jpg',
      },
      {
        icon: 'bi-capsule',
        label: 'الصيدليات وسلاسل الصيدليات',
        desc: 'دعم المحادثات التجارية حول المنتجات والعروض المسموح بها وفق الضوابط والإجراءات المعتمدة.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'المنصات الصحية',
        desc: 'الرد على الاستفسارات التجارية والتعريف بالخدمات المتاحة وتنسيق المواعيد وفق متطلبات المنصة.',
        img: 'Images/platforms.jpg',
      },
      {
        icon: 'bi-cart3',
        label: 'المتاجر الإلكترونية',
        desc: 'تأكيد الطلبات ومتابعة استفسارات البيع والتواصل مع العملاء بشأن المنتجات والعروض ذات الصلة.',
        img: 'Images/Clinic.webp',
      },
      {
        icon: 'bi-briefcase',
        label: 'الشركات الخدمية',
        desc: 'تأهيل العملاء المحتملين ومتابعة عروض الخدمات وترتيب الاجتماعات والاستشارات التجارية.',
        img: 'Images/medical center.jpg',
      },
    ],
    complianceNote: 'تُنفذ أنشطة التواصل وفق نطاق الخدمة وسياسات الخصوصية وموافقات التواصل والضوابط التنظيمية والتسويقية المعمول بها في كل قطاع.',
    faqTitle: 'الأسئلة الشائعة عن فرق المبيعات الهاتفية',
    faqSubtitle: 'إجابات حول نطاق العمل، وقياس الأداء، والتواصل مع العملاء، واستخدام أنظمتك.',
    faqs: [
      {
        q: 'ما الفرق بين المبيعات الهاتفية وخدمة العملاء؟',
        a: 'تركز خدمة العملاء على استقبال الاستفسارات والطلبات ومساعدة العملاء في التعامل معها، بينما تركز المبيعات الهاتفية على التواصل التجاري الاستباقي وتأهيل الفرص ومتابعتها لدعم قرارات الشراء والمبيعات ضمن النطاق المتفق عليه.',
      },
      {
        q: 'هل يمكن قياس عائد الاستثمار من خدمات المبيعات الهاتفية؟',
        a: 'يمكن تقييم العائد بمقارنة تكلفة الخدمة بالنتائج التجارية القابلة للقياس عند توفر البيانات. وقد تشمل المؤشرات المواعيد المحجوزة ومعدلات التحويل وقيمة المبيعات المنسوبة إلى نشاط الفريق.',
      },
      {
        q: 'هل يتواصل الفريق مع عملاء جدد أم حاليين؟',
        a: 'يمكن للفريق التواصل مع العملاء المحتملين والحاليين لتأهيل فرص جديدة أو متابعة العروض والطلبات أو تجديد التواصل مع عملاء سابقين، وفق النطاق وضوابط التواصل المعتمدة.',
      },
      {
        q: 'هل يمكن للفريق إتمام المبيعات أم يقتصر دوره على تأهيل العملاء؟',
        a: 'يُحدد دور الفريق وفق النطاق والصلاحيات والإجراءات المتفق عليها، وقد يشمل تأهيل العملاء وتسليم الفرص أو متابعة العروض والطلبات أو إتمام المبيعات المصرح بها.',
      },
      {
        q: 'هل يلتزم الفريق بنصوص المبيعات والرسائل المعتمدة لدينا؟',
        a: 'نعم. نعد النصوص وإرشادات التعامل مع الاعتراضات بالتعاون معك، ويلتزم الفريق بالرسائل المعتمدة، وأي تحديثات تتم بموافقتك.',
      },
      {
        q: 'هل يمكن للفريق استخدام نظام CRM الحالي لدينا؟',
        a: 'نعم. يمكن للفريق استخدام نظام CRM لتسجيل نشاط المكالمات وتحديث سجلات العملاء والفرص، بعد تحديد الصلاحيات ومتطلبات التشغيل والتدريب.',
      },
      {
        q: 'كيف تتابعون جودة المكالمات وأداء الفريق؟',
        a: 'نراجع جودة المكالمات وفق المعايير المتفق عليها، ونتابع مؤشرات الأداء ونوفر تقارير تشغيلية عبر Mila360 لتقييم النتائج وتحديد فرص التحسين.',
      },
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Telesales Teams for Businesses | Milaserv',
    crumbs: [
      { label: 'Home', to: '/en' },
      { label: 'Our Services', to: '/en/services' },
      { label: 'Telesales Teams', to: null },
    ],
    eyebrow: 'Keep sales opportunities moving with a dedicated telesales team',
    title: 'Telesales Teams',
    lead: 'Milaserv provides dedicated telesales teams to manage the calls and follow-ups behind your sales activity. Working as an extension of your sales team, we engage prospects and existing customers, qualify opportunities, and follow up on quotations, orders and appointments. Your commercial goals and approved processes guide the work, with agreed measures to help you assess results.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Request a Tailored Proposal',
    challengesTag: 'Sales Follow-up Challenges',
    challengesTitle: 'Close the gaps in your sales follow-up',
    challenges: [
      {
        icon: 'bi-graph-down-arrow',
        title: 'Interested prospects without consistent follow-up',
        desc: 'Without regular contact, interested prospects can disengage before an opportunity develops into a sale.',
      },
      {
        icon: 'bi-clock-history',
        title: 'Initial calls taking time from priority opportunities',
        desc: 'Initial calls and enquiry follow-up can take time your sales team could spend negotiating and managing priority opportunities.',
      },
      {
        icon: 'bi-person-x',
        title: 'Former customers falling out of contact',
        desc: 'When contact lapses and customer needs are no longer reviewed, opportunities for repeat business can be missed.',
      },
      {
        icon: 'bi-people',
        title: 'Hiring demands that change with campaigns',
        desc: 'Recruiting, training and managing a sales team takes ongoing effort, especially when campaigns or seasonal demand increase call volumes.',
      },
    ],
    scopeTag: 'Service Scope',
    scopeTitle: 'From first contact to sales follow-up',
    scopeSubtitle: 'We define the team’s responsibilities around your commercial goals, approved processes and agreed service scope.',
    capabilities: [
      {
        icon: 'bi-person-check',
        title: 'Lead qualification and opportunity handover',
        desc: 'Through initial and follow-up calls, we explore prospect needs and assess fit for your products or services. Qualified opportunities are passed to the relevant sales team.',
      },
      {
        icon: 'bi-arrow-repeat',
        title: 'Opportunity follow-up and objection handling',
        desc: 'Maintain consistent follow-up on quotations, orders and commercial enquiries. We handle questions and objections using your approved messages and procedures.',
      },
      {
        icon: 'bi-bag-plus',
        title: 'Cross-selling and upselling',
        desc: 'Contact existing customers about additional products, services or suitable upgrades, guided by their needs and your approved offers and policies.',
      },
      {
        icon: 'bi-person-plus',
        title: 'Re-engaging former customers',
        desc: 'Use planned outreach to understand former customers’ current needs, reopen commercial conversations and introduce relevant services or offers.',
      },
      {
        icon: 'bi-calendar2-check',
        title: 'Sales meetings and appointment follow-up',
        desc: 'Arrange commercial meetings and consultations, confirm bookings, send reminders and follow up under your approved procedures.',
      },
      {
        icon: 'bi-journal-check',
        title: 'CRM records and performance reporting',
        desc: 'Keep customer and opportunity records current in your CRM, log contact outcomes and report on activity and agreed performance measures.',
      },
    ],
    whyTag: 'Why Milaserv',
    whyTitle: 'Sales support built around your commercial goals',
    whyItems: [
      {
        icon: 'bi-people',
        title: 'Dedicated support without additional recruitment',
        desc: 'We recruit and prepare the team for your organisation, then manage its daily activity—without setting up another internal team.',
      },
      {
        icon: 'bi-signpost-split',
        title: 'Clear qualification, follow-up and handovers',
        desc: 'We define how prospects are contacted, qualified, followed up and handed over, helping keep opportunities organised.',
      },
      {
        icon: 'bi-speedometer2',
        title: 'Performance you can measure',
        desc: 'Track agreed measures such as call volumes, contact rates, appointments booked and conversion rates.',
      },
      {
        icon: 'bi-chat-square-text',
        title: 'Conversations that reflect your brand',
        desc: 'We train the team on your approved sales messages and communication style, then review call quality to identify improvements.',
      },
      {
        icon: 'bi-sliders',
        title: 'Capacity that adapts to demand',
        desc: 'Team size and responsibilities can be reviewed as campaigns, seasonal workloads and activity volumes change, subject to available resources and agreement.',
      },
    ],
    workflowTag: 'How We Start',
    workflowTitle: 'Build the team around your sales goals',
    workflowSubtitle: 'A clear setup process aligns the team with your audience, messages, systems and follow-up procedures.',
    onboarding: [
      {
        icon: 'bi-bullseye',
        title: 'Agree the audience, goals and scope',
        desc: 'We define target customers, review your products, services and offers, and agree responsibilities, success measures and scope.',
      },
      {
        icon: 'bi-chat-left-text',
        title: 'Prepare scripts and follow-up procedures',
        desc: 'We develop call scripts and guidance for enquiries and objections, then define follow-up rules, escalation routes and opportunity handovers.',
      },
      {
        icon: 'bi-person-badge',
        title: 'Select and train the team',
        desc: 'We recruit suitable specialists and train them on your products, services, brand voice and systems before launch.',
      },
      {
        icon: 'bi-telephone-forward',
        title: 'Launch and review delivery',
        desc: 'The team begins the agreed activities while we review call quality and performance indicators. Operational reports are available through Mila360.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Refine activity and adjust capacity',
        desc: 'We review results, identify improvements to communication, targeting and follow-up, and agree changes to team size or responsibilities as needs evolve.',
      },
    ],
    kpisTag: 'Mila360 Reporting',
    kpisTitle: 'Track the measures that matter to your sales activity',
    kpisSubtitle: 'We agree clear indicators to help you assess telesales activity and commercial outcomes based on available data:',
    kpis: [
      { icon: 'bi-telephone', metric: 'Call volumes', measure: 'The number of calls completed during the agreed reporting period.' },
      { icon: 'bi-person-lines-fill', metric: 'Contact rates', measure: 'The share of outreach attempts that reach target customers.' },
      { icon: 'bi-calendar-check', metric: 'Appointments booked', measure: 'The number of sales meetings and consultations scheduled.' },
      { icon: 'bi-arrow-left-right', metric: 'Conversion rates', measure: 'The share of opportunities progressing to the next agreed stage.' },
      { icon: 'bi-currency-exchange', metric: 'Sales value', measure: 'Sales value attributable to the team’s activity where the necessary data is available.' },
    ],
    sectorsTag: 'Sectors We Support',
    sectorsTitle: 'Telesales support across sectors',
    sectorsSubtitle: 'We adapt responsibilities to the services, customers and requirements of each sector, within the agreed scope and contact rules.',
    sectors: [
      {
        icon: 'bi-heart-pulse',
        label: 'Medical device and supply companies',
        desc: 'Follow up on commercial enquiries, quotations and purchase orders, and maintain contact with prospective and existing customers.',
        img: 'Images/healthcare.jpg',
      },
      {
        icon: 'bi-capsule',
        label: 'Pharmacies and pharmacy chains',
        desc: 'Support commercial conversations about products and promotions permitted under applicable rules and approved controls.',
        img: 'Images/Phramcy.jpg',
      },
      {
        icon: 'bi-laptop',
        label: 'Healthcare platforms',
        desc: 'Respond to commercial enquiries, explain available services and coordinate appointments in line with platform requirements.',
        img: 'Images/platforms.jpg',
      },
      {
        icon: 'bi-cart3',
        label: 'Online stores',
        desc: 'Confirm orders, follow up on sales enquiries and contact customers about relevant products and offers.',
        img: 'Images/Clinic.webp',
      },
      {
        icon: 'bi-briefcase',
        label: 'Service businesses',
        desc: 'Qualify prospective customers, follow up on service proposals and arrange business meetings and consultations.',
        img: 'Images/medical center.jpg',
      },
    ],
    complianceNote: 'Outreach follows the agreed scope, privacy policies, required contact consents, and the regulatory and marketing rules applicable to your sector.',
    faqTitle: 'Frequently asked questions about telesales',
    faqSubtitle: 'Answers on service scope, performance, customer outreach and your existing systems.',
    faqs: [
      {
        q: 'How is telesales different from customer service?',
        a: 'Customer service primarily responds to enquiries and requests and helps customers resolve them. Telesales focuses on proactive commercial contact, lead qualification and opportunity follow-up to support buying decisions and authorised sales within the agreed scope.',
      },
      {
        q: 'Can we assess the return on investment from telesales?',
        a: 'ROI can be assessed by comparing service cost with measurable commercial outcomes where the necessary data is available. Measures may include appointments booked, conversion rates and sales value attributable to the team.',
      },
      {
        q: 'Do you contact new prospects or existing customers?',
        a: 'We can work with prospects and existing customers to qualify opportunities, follow up on quotations and orders, or reconnect with former customers. Activities remain within the agreed scope and approved contact rules.',
      },
      {
        q: 'Can the team close sales, or does it only qualify leads?',
        a: 'The team’s role can cover lead qualification and handover, quotation and order follow-up, or completing sales where permitted by the agreed scope, authority and procedures.',
      },
      {
        q: 'Will the team use our approved sales messages and scripts?',
        a: 'Yes. We prepare call scripts and guidance for handling objections with your organisation. The team follows your approved messages, and updates are made with your approval.',
      },
      {
        q: 'Can the team use our existing CRM?',
        a: 'Yes. The team can use your CRM to log call activity, update customer records and track opportunities once access permissions, training and operating requirements are in place.',
      },
      {
        q: 'How do you monitor call quality and team performance?',
        a: 'We review call quality against agreed standards, track performance indicators and provide operational reports through Mila360 so you can assess results and identify areas to improve.',
      },
    ],
  },
};

export default function TelesalesPage({ initialLang }) {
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

      <section className="svc-studio-section" id="challenges">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.challengesTag}</span>
            <h2>{data.challengesTitle}</h2>
          </div>
          <div className="svc-why-grid svc-why-grid--two-col">
            {data.challenges.map((item) => (
              <article className="svc-why-card" key={item.title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${item.icon}`} /></span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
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
          <div className="ins-kpi-all-grid">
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
