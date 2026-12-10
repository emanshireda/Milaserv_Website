import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';
import { publicAsset } from '../utils/publicAsset';

const CONTENT = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'خدمات التسويق الإلكتروني | ميلاسيرف',
    home: 'الرئيسية',
    services: 'خدماتنا',
    crumb: 'خدمات التسويق الإلكتروني',
    eyebrow: 'فريق تسويق متكامل، مخصص لمؤسستك وحدها.',
    title: 'خدمات التسويق الإلكتروني',
    lead: 'تبني ميلاسيرف فريق تسويق إلكتروني مخصصًا لمؤسستك، يعمل حصريًا على موقعك الإلكتروني وحساباتك على مواقع التواصل الاجتماعي. يجمع الفريق بين تحسين محركات البحث وتسويق المحتوى، وإدارة السوشيال ميديا، والإعلانات الممولة، وتصميم الجرافيك ومونتاج الفيديو، ضمن منظومة واحدة تحت إدارة واضحة ومؤشرات أداء محددة، وبتكلفة أقل من بناء فريق داخلي.',
    primaryCta: 'احجز استشارة',
    secondaryCta: 'اطلب عرضًا مخصصًا',
    detailTag: 'خدماتنا بالتفصيل',
    detailTitle: 'فريق متكامل يغطي احتياجاتك التسويقية',
    includeLabel: 'ما تتضمنه:',
    bestFor: 'تناسب:',
    servicesList: [
      {
        title: 'تحسين محركات البحث (SEO)',
        desc: 'هدفها أن يظهر موقعك في نتائج البحث عندما يبحث عملاؤك عن خدماتك، فتحصل على زيارات عضوية مستدامة دون الاعتماد الكامل على الإعلانات.',
        points: [
          'بحث الكلمات المفتاحية وتحليل ما يبحث عنه جمهورك ومنافسوك.',
          'تحسين صفحات الموقع (العناوين والأوصاف والمحتوى والروابط الداخلية).',
          'تحسين الجوانب التقنية، مثل سرعة التحميل وتوافق الموقع مع الجوال وهيكلة الصفحات.',
          'بناء الروابط الخارجية وفق ممارسات سليمة تعزز ثقة محركات البحث بموقعك.',
          'متابعة الترتيب والزيارات وتقديم تقارير دورية وتوصيات للتحسين.',
        ],
        best: 'المؤسسات التي تريد خفض اعتمادها على الإعلانات، وبناء حضور رقمي طويل الأمد.',
      },
      {
        title: 'تسويق المحتوى',
        desc: 'يحوّل موقعك إلى مصدر موثوق لعملائك، ويدعم السيو والمبيعات معًا.',
        points: [
          'خطة محتوى مبنية على كلمات البحث واحتياجات الجمهور.',
          'كتابة مقالات وصفحات خدمات ومحتوى تعريفي بأسلوب يناسب هويتك.',
          'تحديث المحتوى القائم وتحسينه ليحافظ على ترتيبه.',
          'مواءمة المحتوى مع رحلة العميل، من التعرف على خدمتك إلى اتخاذ القرار.',
        ],
        best: 'المنشآت الصحية والمتاجر الإلكترونية التي تحتاج بناء الثقة وشرح الخدمات بوضوح.',
      },
      {
        title: 'إدارة السوشيال ميديا',
        desc: 'حضور منتظم ومنسق على حساباتك، يبني علاقة مع جمهورك ويحافظ على صورة علامتك.',
        points: [
          'وضع خطة محتوى شهرية وجدولة المنشورات.',
          'صياغة النصوص وتنسيق المحتوى مع التصاميم والفيديوهات.',
          'النشر على المنصات المتفق عليها.',
          'الرد على التعليقات والرسائل وفق نبرة علامتك وسياساتك (ضمن نطاق الخدمة المتفق عليه).',
          'تقارير دورية عن التفاعل والانتشار ونمو الحسابات.',
        ],
        best: 'من يريد حضورًا ثابتًا دون أن ينشغل فريقه الداخلي بالإدارة اليومية.',
      },
      {
        title: 'الإعلانات الممولة',
        desc: 'تصل بخدماتك إلى الجمهور المناسب في الوقت المناسب، بميزانية مدروسة وتتبع واضح للنتائج.',
        points: [
          'تحديد الأهداف والجمهور المستهدف والمنصات الإعلانية المناسبة.',
          'إعداد الحملات وكتابة الإعلانات وربطها بالتصاميم.',
          'تحسين الحملات بشكل مستمر لخفض تكلفة اكتساب العميل ورفع العائد.',
          'إعداد تتبع التحويلات وتقارير تربط الإنفاق بالنتائج.',
        ],
        best: 'من يحتاج نتائج أسرع، أو يطلق عروضًا وحملات موسمية.',
      },
      {
        title: 'تصميم الجرافيك',
        desc: 'محتوى بصري احترافي بمعايير عالمية، يجذب الانتباه ويبسط المعلومة ويدعم المبيعات والحملات.',
        points: [
          'منشورات ومواد السوشيال ميديا، الثابتة والمتحركة (Reels).',
          'تصاميم الإعلانات والبانرات والكروت الترويجية.',
          'صور المنتجات وبطاقات العروض والمتاجر.',
          'مواد متسقة مع دليل هويتك البصرية (الألوان والخطوط والشعار).',
        ],
        best: 'كل جهة تحتاج تصاميم منتظمة بجودة ثابتة، خصوصًا الصيدليات والمتاجر الإلكترونية والمنشآت الصحية.',
      },
      {
        title: 'مونتاج الفيديو',
        desc: 'فيديوهات قصيرة تشرح الخدمات وتوصل الفكرة بسرعة، وتناسب طبيعة كل منصة.',
        points: [
          'فيديوهات قصيرة توضيحية وتعليمية.',
          'مونتاج وتعديل المحتوى لمنصات YouTube وTikTok وInstagram وغيرها.',
          'تجهيز المحتوى بالمقاسات والصيغ المناسبة لكل منصة.',
        ],
        best: 'من لديه مواد مصورة ويحتاج مونتاجًا احترافيًا، أو يريد محتوى توعويًا وتسويقيًا قصيرًا.',
      },
    ],
    tools: 'يعتمد الفريق أدوات احترافية، منها Adobe Creative Cloud وCanva Pro وFigma وCapCut.',
    dedicatedTag: 'فريق مخصص لمؤسستك',
    dedicatedTitle: 'ماذا يعني ذلك؟',
    dedicated: [
      ['حصرية كاملة', 'يعمل الفريق على مؤسستك وحدها، دون مشاركة وقته مع عملاء آخرين.'],
      ['نطاق عمل محدد', 'موقعك الإلكتروني وحساباتك على مواقع التواصل الاجتماعي فقط.'],
      ['معرفة تراكمية بعلامتك', 'يكتسب الفريق مع الوقت فهمًا أعمق لهويتك وجمهورك وخدماتك.'],
      ['قنوات تواصل مباشرة', 'نقطة اتصال واضحة وآلية اعتماد سريعة.'],
      ['التزام بإجراءاتك', 'يعمل الفريق وفق دليل هويتك وسياساتك ومراحل الاعتماد المتفق عليها.'],
    ],
    comparisonTag: 'مقارنة',
    comparisonTitle: 'الفريق المخصص وشركات التسويق التقليدية',
    comparison: [
      ['التخصيص', 'ميلاسيرف: فريق مخصص لمؤسستك وحدها.', 'الشركات التقليدية: فريق يخدم غالبًا عدة عملاء في آن واحد.'],
      ['اختيار الخدمات', 'ميلاسيرف: تختار الخدمة أو الخدمات التي تحتاجها وتعدلها لاحقًا.', 'الشركات التقليدية: باقات جاهزة قد تتضمن خدمات لا تحتاجها.'],
      ['الاستمرارية والفهم', 'ميلاسيرف: فريق ثابت تتراكم لديه المعرفة بعلامتك.', 'الشركات التقليدية: قد يتغير القائمون على الحساب بين الحملات.'],
      ['نطاق الخدمات', 'ميلاسيرف: منظومة متكاملة تحت إدارة واحدة عند الحاجة.', 'الشركات التقليدية: خدمات قد تتوزع بين أقسام أو موردين مختلفين.'],
      ['التواصل والمتابعة', 'ميلاسيرف: تواصل مباشر مع الفريق، ومتابعة دورية للمهام والأداء.', 'الشركات التقليدية: تواصل يتم غالبًا عبر مدير حساب، واجتماعات دورية.'],
      ['نموذج التكلفة', 'ميلاسيرف: نموذج تكلفة واضح مماثل للفريق الداخلي، دون أعباء التوظيف والإدارة.', 'الشركات التقليدية: رسوم وكالة تتفاوت بحسب الباقة ونطاق العمل.'],
      ['المرونة', 'ميلاسيرف: توسيع الفريق أو تقليصه وفق أهدافك ومواسم عملك.', 'الشركات التقليدية: باقات ونطاقات عمل ثابتة في الغالب.'],
      ['الشفافية', 'ميلاسيرف: رؤية كاملة لأداء الفريق ومهامه عبر نظام Mila360.', 'الشركات التقليدية: تقارير بصيغة تحددها الوكالة.'],
      ['الخبرة القطاعية', 'ميلاسيرف: تخصص في خدمة المنشآت الصحية والصيدليات والمتاجر الإلكترونية.', 'الشركات التقليدية: خبرة عامة عبر قطاعات متعددة في الغالب.'],
    ],
    comparisonNote: 'تناسب الوكالات التقليدية المشروعات القصيرة والحملات المحددة، بينما يناسب الفريق المخصص المؤسسات الراغبة في الاستمرارية والتحكم والنمو المستدام.',
    approachTag: 'منهجية العمل',
    approachTitle: 'من تحديد الاحتياج إلى التحسين والتوسع',
    approach: [
      ['تحديد الأهداف والاحتياج', 'نراجع علامتك وجمهورك وموقعك وحساباتك، ونحدد الخدمات التي تحتاجها فعلًا ومؤشرات الأداء المطلوبة.'],
      ['تصميم الفريق', 'نحدد الأدوار المطلوبة وحجم الفريق بما يتناسب مع الخدمات التي اخترتها.'],
      ['التأهيل', 'نختار الكفاءات وندربها على هويتك وإجراءاتك وأنظمتك قبل بدء التشغيل.'],
      ['التشغيل والمتابعة', 'ينفذ الفريق الخطة على موقعك وحساباتك، مع تقارير أداء منتظمة.'],
      ['التحسين والتوسع', 'نحلل النتائج ونطور الخطة، ونضيف خدمات أو نعدل الفريق متى احتجت.'],
    ],
    sectorsSummary: 'الرعاية الصحية، والصيدليات، والمنصات الصحية، والمتاجر الإلكترونية، وقطاع الخدمات.',
    startTitle: 'ابدأ بالخدمات التي تحتاجها اليوم',
    startDesc: 'احجز استشارة مع أحد مستشارينا لتحديد الخدمات الأنسب لمؤسستك وتركيبة الفريق ومؤشرات الأداء المقترحة.',
    faqTitle: 'أسئلة شائعة',
    faqs: [
      ['هل أضطر للتعاقد على جميع خدمات التسويق؟', 'لا. يمكنك اختيار خدمة واحدة أو مجموعة خدمات أو فريقًا متكاملًا، وفق احتياجك ونطاق الخدمة المتفق عليه، ويمكن تعديل التركيبة لاحقًا.'],
      ['ما المقصود بأن الفريق مخصص لمؤسستي؟', 'أن يعمل الفريق على مؤسستك وحدها وفق هويتك وأهدافك، دون مشاركة وقته مع عملاء آخرين.'],
      ['ما نطاق عمل الفريق؟', 'موقعك الإلكتروني وحساباتك على مواقع التواصل الاجتماعي، وفق نطاق الخدمة المتفق عليه.'],
      ['هل يمكن العمل مع فريقنا الداخلي؟', 'نعم، يمكن للفريق دعم فريقك الداخلي في جانب محدد، أو العمل بالتكامل معه ضمن أدوار متفق عليها.'],
      ['ما الفرق بين الفريق المخصص وشركات التسويق؟', 'تخدم شركات التسويق غالبًا عدة عملاء بفريق مشترك وباقات ثابتة. أما الفريق المخصص فيعمل لمؤسستك وحدها، ويتراكم فهمه لعلامتك، ويمكن توسيعه أو تقليصه وفق احتياجك.'],
      ['هل يمكن طلب الجرافيك والمونتاج فقط؟', 'نعم، يمكن طلب أي خدمة بمفردها، وفق نطاق الخدمة المتفق عليه.'],
      ['هل يلتزم الفريق بهويتنا البصرية؟', 'نعم، يعمل الفريق وفق دليل هويتك البصرية، ونتعاون معك على إعداد إرشادات واضحة إن لم تكن متوفرة.'],
      ['كيف يتم متابعة الأداء؟', 'عبر تقارير أداء دورية، ونظام Mila360 لمتابعة المهام ومؤشرات الأداء المتفق عليها.'],
      ['كم يستغرق تجهيز الفريق؟', 'يعتمد على حجم الفريق ونطاق الخدمة، ونحدد الجدول الزمني بعد الاستشارة الأولى.'],
      ['كيف تُدار صلاحيات الوصول إلى الموقع والحسابات؟', 'وفق الصلاحيات التي تحددها مؤسستك، وبما يتوافق مع سياسات الخصوصية وضوابط حماية البيانات المعتمدة.'],
    ],
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Digital Marketing Services | Milaserv',
    home: 'Home',
    services: 'Our Services',
    crumb: 'Digital Marketing Services',
    eyebrow: 'A Fully Integrated Marketing Team, Dedicated Exclusively to Your Organization.',
    title: 'Digital Marketing Services',
    lead: 'Milaserv builds a dedicated digital marketing team exclusively for your organization, working solely on your website and social media accounts. The team brings together SEO, content marketing, social media management, paid advertising, graphic design, and video editing under one integrated structure, with clear management and defined performance KPIs — at a lower cost than building an in-house team.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Request a Custom Quote',
    detailTag: 'Our Services in Detail',
    detailTitle: 'An integrated team covering your marketing needs',
    includeLabel: 'What’s Included:',
    bestFor: 'Best For:',
    servicesList: [
      {
        title: 'Search Engine Optimization (SEO)',
        desc: 'Help your website appear in search results when potential customers search for your services, generating sustainable organic traffic without relying entirely on paid advertising.',
        points: [
          'Keyword research and analysis of what your audience and competitors are searching for.',
          'On-page optimization, including page titles, meta descriptions, content, and internal links.',
          'Technical SEO improvements, including page speed, mobile responsiveness, and website structure.',
          'Ethical link building to strengthen your website’s credibility with search engines.',
          'Ranking and traffic monitoring, with regular reports and recommendations for improvement.',
        ],
        best: 'Organizations looking to reduce their reliance on paid advertising and build a strong, long-term digital presence.',
      },
      {
        title: 'Content Marketing',
        desc: 'Turn your website into a trusted resource for your customers while supporting both SEO and sales.',
        points: [
          'Content planning based on search keywords and audience needs.',
          'Writing articles, service pages, and brand content aligned with your brand identity.',
          'Updating and optimizing existing content to maintain and improve its search rankings.',
          'Aligning content with the customer journey, from discovering your services to making a decision.',
        ],
        best: 'Healthcare providers and e-commerce businesses looking to build trust and communicate their services clearly.',
      },
      {
        title: 'Social Media Management',
        desc: 'Maintain a consistent and well-coordinated presence across your social media accounts, building relationships with your audience and strengthening your brand image.',
        points: [
          'Developing monthly content plans and scheduling posts.',
          'Writing captions and coordinating content with visual designs and videos.',
          'Publishing content across agreed-upon platforms.',
          'Managing comments and messages in line with your brand voice and policies, within the agreed scope of service.',
          'Providing regular reports on engagement, reach, and account growth.',
        ],
        best: 'Organizations that want to maintain a consistent social media presence without adding the daily management workload to their in-house team.',
      },
      {
        title: 'Paid Advertising',
        desc: 'Reach the right audience at the right time through carefully planned budgets and transparent performance tracking.',
        points: [
          'Defining campaign objectives, target audiences, and the most suitable advertising platforms.',
          'Setting up campaigns, writing ad copy, and coordinating ads with visual creatives.',
          'Continuously optimizing campaigns to reduce customer acquisition costs and improve return on investment.',
          'Setting up conversion tracking and preparing reports that connect advertising spend to results.',
        ],
        best: 'Organizations seeking faster results or planning promotional offers and seasonal campaigns.',
      },
      {
        title: 'Graphic Design',
        desc: 'Professional visual content that captures attention, simplifies information, and supports your marketing campaigns and sales objectives.',
        points: [
          'Static and animated social media content, including Reels.',
          'Advertising creatives, banners, and promotional materials.',
          'Product images, promotional graphics, and e-commerce visuals.',
          'Designs aligned with your brand guidelines, including colors, fonts, and logo usage.',
        ],
        best: 'Organizations that need consistent, high-quality visual content, particularly pharmacies, e-commerce businesses, and healthcare providers.',
      },
      {
        title: 'Video Editing',
        desc: 'Short-form videos that explain your services and communicate your message effectively, tailored to each platform.',
        points: [
          'Short educational and explainer videos.',
          'Video editing and content adaptation for YouTube, TikTok, Instagram, and other platforms.',
          'Video formatting and resizing to meet each platform’s specifications.',
        ],
        best: 'Organizations with existing video footage that need professional editing, or those looking to create short educational and marketing videos.',
      },
    ],
    tools: 'Our team uses professional tools, including Adobe Creative Cloud, Canva Pro, Figma, and CapCut.',
    dedicatedTag: 'A Dedicated Team',
    dedicatedTitle: 'What Does a Dedicated Team Mean for Your Organization?',
    dedicated: [
      ['Full Exclusivity', 'Your team works exclusively for your organization, without sharing its time with other clients.'],
      ['Clearly Defined Scope', 'Work is focused on your website and social media accounts.'],
      ['Growing Brand Knowledge', 'Over time, your team develops a deeper understanding of your brand, audience, and services.'],
      ['Direct Communication', 'A clear point of contact and a streamlined approval process.'],
      ['Alignment with Your Processes', 'Your team follows your brand guidelines, policies, and agreed-upon approval workflows.'],
    ],
    comparisonTag: 'A Clear Comparison',
    comparisonTitle: 'Dedicated Team vs. Traditional Marketing Agencies',
    comparison: [
      ['Team Allocation', 'Milaserv: A team dedicated exclusively to your organization.', 'Traditional Agencies: A shared team typically serving multiple clients simultaneously.'],
      ['Service Selection', 'Milaserv: Choose the services you need and adjust them as your needs evolve.', 'Traditional Agencies: Predefined packages that may include services you don’t need.'],
      ['Continuity & Brand Knowledge', 'Milaserv: A consistent team that builds deeper knowledge of your brand over time.', 'Traditional Agencies: Team members handling your account may change between campaigns.'],
      ['Service Structure', 'Milaserv: An integrated system under one management structure, when needed.', 'Traditional Agencies: Services may be distributed across different departments or vendors.'],
      ['Communication & Follow-up', 'Milaserv: Direct communication with your team and regular task and performance tracking.', 'Traditional Agencies: Communication typically goes through an account manager, with scheduled meetings.'],
      ['Cost Structure', 'Milaserv: A clear cost model comparable to an in-house team, without recruitment and management overhead.', 'Traditional Agencies: Agency fees vary depending on the package and scope of work.'],
      ['Flexibility', 'Milaserv: Scale your team up or down based on your goals and business needs.', 'Traditional Agencies: Packages and scopes of work are generally fixed.'],
      ['Transparency', 'Milaserv: Full visibility into team performance and tasks through Mila360.', 'Traditional Agencies: Reports are typically provided in formats determined by the agency.'],
      ['Industry Expertise', 'Milaserv: Specialized in serving healthcare providers, pharmacies, and e-commerce businesses.', 'Traditional Agencies: Generally offer broad experience across multiple industries.'],
    ],
    comparisonNote: 'Traditional agencies are often suitable for short-term projects and specific campaigns, while a dedicated team is better suited to organizations seeking continuity, greater control, and sustainable growth.',
    approachTag: 'Our Approach',
    approachTitle: 'From understanding your needs to optimization and scaling',
    approach: [
      ['Discovery & Needs Assessment', 'We review your brand, audience, website, and social media accounts to identify the services you actually need and define the relevant performance KPIs.'],
      ['Team Design', 'We determine the required roles and team size based on the services you’ve selected.'],
      ['Onboarding & Training', 'We select the right professionals and train them on your brand identity, processes, and systems before operations begin.'],
      ['Execution & Performance Monitoring', 'Your team executes the plan across your website and social media accounts, with regular performance reporting.'],
      ['Optimization & Scaling', 'We analyze results, refine the strategy, and add services or adjust the team as your needs evolve.'],
    ],
    sectorsSummary: 'Healthcare, pharmacies, healthcare platforms, e-commerce, and service-based businesses.',
    startTitle: 'Start with the Services You Need Today',
    startDesc: 'Book a consultation with one of our consultants to identify the right services, team structure, and proposed performance KPIs for your organization.',
    faqTitle: 'Frequently Asked Questions (FAQ)',
    faqs: [
      ['Do I have to sign up for all marketing services?', 'No. You can choose a single service, a combination of services, or a fully integrated team based on your needs and the agreed scope of work. You can also adjust your service setup as your needs change.'],
      ['What does it mean to have a team dedicated to my organization?', 'It means your team works exclusively for your organization, following your brand identity and business objectives, without sharing its time with other clients.'],
      ['What is the team’s scope of work?', 'Your website and social media accounts, as defined in the agreed scope of service.'],
      ['Can the team work alongside our in-house staff?', 'Yes. Our team can support your in-house staff in specific areas or work as an integrated extension of your team, with clearly defined roles and responsibilities.'],
      ['What’s the difference between a dedicated team and a traditional marketing agency?', 'Traditional agencies typically serve multiple clients through shared teams and predefined packages. A dedicated team, on the other hand, works exclusively for your organization, develops a deeper understanding of your brand over time, and can scale up or down based on your needs.'],
      ['Can I request graphic design and video editing only?', 'Yes. You can choose any individual service based on the agreed scope of work.'],
      ['Will the team follow our visual identity?', 'Yes. Our team follows your brand guidelines. If you don’t have established guidelines, we’ll work with you to develop clear visual identity guidelines.'],
      ['How is performance monitored?', 'Through regular performance reports and Mila360, which provides visibility into tasks and the agreed performance KPIs.'],
      ['How long does it take to set up the team?', 'The timeline depends on the team size and scope of service. We’ll confirm the expected timeline after the initial consultation.'],
      ['How is access to our website and accounts managed?', 'Access is managed according to the permissions defined by your organization and in alignment with your privacy policies and applicable data protection requirements.'],
    ],
  },
};

export default function DigitalMarketingPage({ initialLang }) {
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
        style={{ '--hero-bg': `url("${publicAsset('Images/marketing.jpg')}")` }}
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
            <Link className="btn btn-glass btn-lg" to={resolvedLang === 'en' ? '/en/contact' : '/contact'}>{data.secondaryCta}</Link>
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="marketing-services">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.detailTag}</span>
            <h2>{data.detailTitle}</h2>
          </div>
          <div className="svc-matrix-grid" style={{ gridTemplateColumns: '1fr' }}>
            {data.servicesList.map((service, idx) => (
              <article className="svc-matrix-row" key={service.title} data-reveal>
                <span className="svc-matrix-idx">{String(idx + 1).padStart(2, '0')}</span>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${['bi-search', 'bi-file-earmark-richtext', 'bi-share', 'bi-megaphone', 'bi-palette', 'bi-camera-reels'][idx]}`} /></span>
                <div className="svc-matrix-text">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <strong>{data.includeLabel}</strong>
                  <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <p><strong>{data.bestFor}</strong> {service.best}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="svc-compliance-note mt-4" data-reveal><i className="bi bi-tools" aria-hidden="true" /><span>{data.tools}</span></p>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="dedicated-team">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.dedicatedTag}</span>
            <h2>{data.dedicatedTitle}</h2>
          </div>
          <div className="svc-why-grid">
            {data.dedicated.map(([title, desc], idx) => (
              <article className="svc-why-card" key={title} data-reveal>
                <span className="faq-dark-icon-badge" aria-hidden="true"><i className={`bi ${['bi-lock', 'bi-bullseye', 'bi-lightbulb', 'bi-chat-dots', 'bi-diagram-3'][idx]}`} /></span>
                <h3>{title}</h3><p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="comparison">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <span className="faq-eyebrow-pill">{data.comparisonTag}</span>
            <h2>{data.comparisonTitle}</h2>
          </div>
          <div className="svc-matrix-grid">
            {data.comparison.map(([topic, milaserv, traditional], idx) => (
              <article className="svc-matrix-row" key={topic} data-reveal>
                <span className="svc-matrix-idx">{String(idx + 1).padStart(2, '0')}</span>
                <div className="svc-matrix-text">
                  <h3>{topic}</h3><p>{milaserv}</p><p>{traditional}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="svc-compliance-note mt-4" data-reveal><i className="bi bi-info-circle" aria-hidden="true" /><span>{data.comparisonNote}</span></p>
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
                  <span className="ins-step-card__icon" aria-hidden="true"><i className={`bi ${['bi-search', 'bi-diagram-3', 'bi-person-check', 'bi-play-circle', 'bi-graph-up-arrow'][idx]}`} /></span>
                </div>
                <h3>{title}</h3><p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-studio-section svc-studio-section--alt" id="getting-started">
        <div className="container">
          <div className="svc-minimal-head" data-reveal>
            <h2>{data.startTitle}</h2>
            <p>{data.startDesc}</p>
            <p>{data.sectorsSummary}</p>
          </div>
        </div>
      </section>

      <section className="svc-studio-section" id="faq">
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
