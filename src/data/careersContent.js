// src/data/careersContent.js
// Content for /careers (ar) and /en/careers (en). Source: "Careers content" PDF.
// JOBS are placeholders: replace with the real vacancies.

export const CAREERS_CONTENT = {
  ar: {
    dir: 'rtl',
    lang: 'ar',
    hero: {
      eyebrow: 'الوظائف في ميلاسيرف',
      title1: 'ابنِ مسيرة مهنية',
      title2: 'تصنع فرقًا في الرعاية الصحية',
      text: 'في ميلاسيرف، نُقدّر إمكاناتك، وندعم تطورك المهني، ونُمكّنك من إحداث أثر ملموس في قطاع الرعاية الصحية.',
      primary: 'استكشف الفرص الوظيفية',
      secondary: 'تواصل معنا',
    },
    values: {
      tag: 'قيمنا',
      title: 'ما نؤمن به يحدد طريقة عملنا',
      hint: 'مرّر على البطاقة أو المسها لتكتشف القيمة',
      items: [
        { icon: 'bi-stars', title: 'التميز في خدمة العملاء', desc: 'نضع عملاءنا في صميم أعمالنا، ونسعى دائمًا إلى فهم احتياجاتهم وتقديم خدمات تتجاوز توقعاتهم.' },
        { icon: 'bi-hand-thumbs-up-fill', title: 'الاحترام', desc: 'نعزز ثقافة الاحترام المتبادل على جميع المستويات المؤسسية، وفي كافة تعاملاتنا مع الزملاء والقيادات والعملاء.' },
        { icon: 'bi-rocket-takeoff-fill', title: 'التمكين', desc: 'نرسّخ ثقافة قائمة على الثقة والتمكين، ونشجع موظفينا على المبادرة وتحمّل المسؤولية وتحقيق كامل إمكاناتهم.' },
        { icon: 'bi-people-fill', title: 'التنوع', desc: 'نُقدّر تنوع الكفاءات والخبرات ووجهات النظر، إيمانًا بأن هذا التنوع يعزز التعاون ويسهم في تحقيق النجاح المشترك.' },
        { icon: 'bi-patch-check-fill', title: 'الالتزام بالجودة', desc: 'نلتزم بمعايير عالية من الدقة والمهنية والمسؤولية في جميع خدماتنا، إدراكًا لأهمية دورنا في قطاع الرعاية الصحية.' },
      ],
    },
    future: {
      tag: 'مستقبلك معنا',
      title: 'ابنِ مستقبلك المهني مع ميلاسيرف',
      text: 'ميلاسيرف شركة متخصصة في خدمات الرعاية الصحية، توفر كفاءات مهنية تعمل عن بُعد لدعم مؤسسات الرعاية الصحية في مختلف دول الخليج، وتجمع بين الخبرة والالتزام بجودة الخدمات.',
      gainTitle: 'ماذا نقدم لك؟',
      items: [
        { icon: 'bi-mortarboard-fill', title: 'تطوير مهني مستمر', desc: 'وسّع معرفتك وعزز خبراتك من خلال برامج التدريب المستمر وفرص التطور المهني.' },
        { icon: 'bi-globe-europe-africa', title: 'خبرات تتجاوز الحدود', desc: 'وسّع آفاقك المهنية من خلال اكتساب خبرات عملية مع مؤسسات الرعاية الصحية في مختلف دول الخليج.' },
        { icon: 'bi-heart-fill', title: 'ثقافة عمل داعمة', desc: 'اعمل إلى جانب فريق من المتخصصين، ضمن بيئة عمل تقوم على الاحترام المتبادل وتُقدّر جهودك وإسهاماتك.' },
        { icon: 'bi-bullseye', title: 'مسيرة مهنية ذات أثر', desc: 'ابنِ مسيرة مهنية تساهم من خلالها بخبراتك في تطوير مستقبل الرعاية الصحية.' },
      ],
    },
    jobs: {
      id: 'opportunities',
      tag: 'الوظائف المتاحة',
      title: 'الفرص الوظيفية المتاحة',
      text: 'اختر الدور المناسب لك وقدّم طلبك من خلال صفحة التواصل.',
      all: 'الكل',
      apply: 'قدّم الآن',
      empty: 'لا توجد وظائف متاحة في هذا القسم حاليًا.',
      items: [
        { id: 'cs-agent', title: 'موظف خدمة عملاء (قطاع صحي)', department: 'خدمة العملاء', type: 'دوام كامل', location: 'مصر · عن بُعد', summary: 'استقبال استفسارات المرضى وحجز المواعيد وفق إجراءات المنشأة.' },
        { id: 'qa-spec', title: 'أخصائي ضمان جودة', department: 'الجودة', type: 'دوام كامل', location: 'مصر', summary: 'مراجعة المكالمات والتفاعلات وتقييم الأداء وفق المعايير المتفق عليها.' },
        { id: 'team-lead', title: 'قائد فريق', department: 'الإدارة', type: 'دوام كامل', location: 'مصر', summary: 'متابعة أداء الفريق ومؤشرات الخدمة وتطوير مهارات الموظفين.' },
        { id: 'frontend', title: 'مطور واجهات أمامية', department: 'التقنية', type: 'دوام كامل', location: 'مصر', summary: 'تطوير وتحسين واجهات المنصات الرقمية الداخلية والموقع.' },
      ],
    },
    events: {
      tag: 'فعالياتنا',
      title: 'أحدث الفعاليات',
      more: 'عرض المزيد',
      prev: 'السابق',
      next: 'التالي',
    },
  },
  en: {
    dir: 'ltr',
    lang: 'en',
    hero: {
      eyebrow: 'Careers at Milaserv',
      title1: 'Build a Career That',
      title2: 'Makes a Difference in Healthcare',
      text: 'At Milaserv, we value your potential, support your professional growth, and empower you to make a meaningful impact in healthcare.',
      primary: 'Explore Careers',
      secondary: 'Contact Us',
    },
    values: {
      tag: 'Our Values',
      title: 'What we believe shapes how we work',
      hint: 'Hover or tap a card to reveal the value',
      items: [
        { icon: 'bi-stars', title: 'Customer Excellence', desc: 'We put our customers at the heart of everything we do, striving to understand their needs and exceed their expectations.' },
        { icon: 'bi-hand-thumbs-up-fill', title: 'Respect', desc: 'We foster a culture of mutual respect across all levels of the organization, in every interaction with colleagues, leaders, and clients.' },
        { icon: 'bi-rocket-takeoff-fill', title: 'Empowerment', desc: 'We cultivate a culture of trust and empowerment, encouraging our people to take initiative, embrace responsibility, and reach their full potential.' },
        { icon: 'bi-people-fill', title: 'Diversity', desc: 'We value diverse talents, experiences, and perspectives, recognizing that our differences strengthen collaboration and drive collective success.' },
        { icon: 'bi-patch-check-fill', title: 'Commitment to Quality', desc: 'We uphold high standards of accuracy, professionalism, and accountability in every service we deliver, recognizing our responsibility to the healthcare sector.' },
      ],
    },
    future: {
      tag: 'Your Future',
      title: 'Build Your Future with Milaserv',
      text: 'At Milaserv, we provide specialized offshore teams to support healthcare organizations across the Gulf region, combining professional expertise with a commitment to service quality.',
      gainTitle: 'What You Gain with Us',
      items: [
        { icon: 'bi-mortarboard-fill', title: 'Continuous Professional Development', desc: 'Expand your knowledge and strengthen your expertise through ongoing training and professional development opportunities.' },
        { icon: 'bi-globe-europe-africa', title: 'International Exposure', desc: 'Broaden your professional horizons through hands-on experience with healthcare organizations across the Gulf region.' },
        { icon: 'bi-heart-fill', title: 'A Culture That Supports You', desc: 'Work alongside dedicated professionals in a supportive environment built on mutual respect, where your contributions are valued.' },
        { icon: 'bi-bullseye', title: 'Purpose-Driven Career', desc: 'Build a meaningful career where your expertise contributes to the future of healthcare.' },
      ],
    },
    jobs: {
      id: 'opportunities',
      tag: 'Open Roles',
      title: 'Current Job Vacancies',
      text: 'Pick the role that fits you and apply through our contact page.',
      all: 'All',
      apply: 'Apply now',
      empty: 'No open roles in this department right now.',
      items: [
        { id: 'cs-agent', title: 'Customer Service Agent (Healthcare)', department: 'Customer Service', type: 'Full time', location: 'Egypt · Remote', summary: 'Handle patient inquiries and appointment booking following each facility\'s procedures.' },
        { id: 'qa-spec', title: 'Quality Assurance Specialist', department: 'Quality', type: 'Full time', location: 'Egypt', summary: 'Review calls and interactions and score performance against agreed standards.' },
        { id: 'team-lead', title: 'Team Leader', department: 'Management', type: 'Full time', location: 'Egypt', summary: 'Track team performance and service KPIs and grow the skills of the team.' },
        { id: 'frontend', title: 'Front-End Developer', department: 'Technology', type: 'Full time', location: 'Egypt', summary: 'Build and improve the interfaces of internal digital platforms and the website.' },
      ],
    },
    events: {
      tag: 'Our Events',
      title: 'Latest Events',
      more: 'Show more',
      prev: 'Previous',
      next: 'Next',
    },
  },
};
