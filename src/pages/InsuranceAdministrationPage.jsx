import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/faq.css';
import '../styles/service-detail.css';

const CONTENT = {
    ar: {
        lang: 'ar',
        dir: 'rtl',
        pageTitle: 'إدارة الموافقات التأمينية والمطالبات الطبية | ميلاسيرف',
        crumbs: [
            { label: 'الرئيسية', to: '/' },
            { label: 'خدماتنا', to: '/services' },
            { label: 'إدارة الموافقات التأمينية والمطالبات الطبية', to: null },
        ],
        eyebrow: 'من طلب الموافقة إلى متابعة المستحقات، فريق متخصص يدعم كفاءة دورة التأمين في منشأتك',
        title: 'إدارة الموافقات التأمينية والمطالبات الطبية للمنشآت الصحية',
        lead: 'توفّر ميلاسيرف فرق دعم تأميني تعمل عن بُعد على أنظمة منشأتك والمنصات المعتمدة، وتتولى المهام التشغيلية المرتبطة بالموافقات والمطالبات الطبية وفق إجراءات واضحة ومؤشرات أداء متفق عليها، بما يساعد على تقليل الأخطاء التشغيلية وتحسين متابعة المستحقات، دون الحاجة إلى إنشاء فريق داخلي إضافي.',
        primaryCta: 'احجز استشارة',
        secondaryCta: 'تواصل معنا',
        challengesTag: 'تحديات نعالجها',
        challengesTitle: 'تحديات تساعدك ميلاسيرف على التعامل معها',
        challengesSubtitle: 'قد تؤثر الأخطاء التشغيلية وضعف المتابعة على كفاءة دورة التأمين وتأخر معالجة المطالبات. وتساعدك فرق ميلاسيرف على التعامل مع تحديات مثل:',
        problemLabel: 'التحدي',
        solutionLabel: 'دعم ميلاسيرف',
        challenges: [
            {
                id: 'delays',
                icon: 'bi-clock-history',
                title: 'تأخر طلبات الموافقات',
                problem: 'بطء معالجة الطلبات وتأخر الملاحظات أو المستندات المطلوبة.',
                solution: 'متابعة الطلبات والملاحظات والتنسيق بشأن المتطلبات الناقصة لتقليل التأخير المرتبط بالإجراءات.',
            },
            {
                id: 'errors',
                icon: 'bi-file-earmark-check',
                title: 'أخطاء المطالبات ونقص المستندات',
                problem: 'إرسال ملفات غير مكتملة أو تحتوي على أخطاء قابلة للتجنب.',
                solution: 'مراجعة الملفات قبل تقديمها للحد من الأخطاء القابلة للتجنب.',
            },
            {
                id: 'denials',
                icon: 'bi-arrow-repeat',
                title: 'تراكم المطالبات المرفوضة',
                problem: 'تأخر مراجعة أسباب الرفض ومتابعة الحالات القابلة للتصحيح أو الاعتراض.',
                solution: 'تنظيم مراجعة أسباب الرفض ومتابعة الحالات التي يمكن تصحيحها أو الاعتراض عليها.',
            },
            {
                id: 'receivables',
                icon: 'bi-cash-stack',
                title: 'صعوبة متابعة المستحقات',
                problem: 'ضعف وضوح حالات المطالبات والسداد والمبالغ المعلقة للمتابعة.',
                solution: 'رصد حالات المطالبات والسداد والمبالغ المعلقة، وتوفير بيانات واضحة للمتابعة.',
            },
            {
                id: 'workload',
                icon: 'bi-people',
                title: 'ضغط المهام على الفريق الداخلي',
                problem: 'ازدحام المهام التأمينية التشغيلية اليومية على فريق المنشأة.',
                solution: 'تولّي المهام التأمينية التشغيلية بما يتيح لفريق منشأتك التركيز على مسؤولياته الأساسية.',
            },
        ],

        scopeTag: 'مراحل دورة التأمين',
        scopeTitle: 'كيف ندعم إدارة الموافقات والمطالبات الطبية في منشأتك؟',
        scopeSubtitle: 'نقدم خدمات تشغيلية تغطي مراحل دورة التأمين الطبي، مع إمكانية تخصيص نطاق عمل الفريق وفق احتياجات منشأتك وأنظمتها.',
        stages: [
            {
                icon: 'bi-person-check',
                title: 'التحقق من الأهلية والتغطية التأمينية',
                desc: 'التحقق من أهلية المرضى والتغطية التأمينية المتاحة، ومراجعة البيانات والمتطلبات اللازمة قبل تقديم الخدمات، مع متابعة الحالات التي تحتاج إلى استيضاح أو استكمال معلومات.',
            },
            {
                icon: 'bi-shield-check',
                title: 'إدارة طلبات الموافقات المسبقة',
                desc: 'تجهيز طلبات الموافقات المسبقة وتقديمها عبر الأنظمة المعتمدة، ومتابعة حالاتها والتنسيق لاستكمال المستندات المطلوبة، مع تصعيد الطلبات المتأخرة وفق الإجراءات المتفق عليها.',
            },
            {
                icon: 'bi-file-medical',
                title: 'تجهيز المطالبات الطبية ومراجعتها',
                desc: 'إعداد المطالبات والتحقق من اكتمال البيانات والمستندات، ورصد الأخطاء والتكرار قبل الإرسال، والتنسيق مع المختصين بشأن الترميز الطبي والمتطلبات المرتبطة بالخدمات المقدمة.',
            },
            {
                icon: 'bi-send-check',
                title: 'تقديم المطالبات ومتابعتها',
                desc: 'تقديم المطالبات عبر القنوات المعتمدة ضمن المدد المحددة، ومتابعة حالاتها والردود الواردة من شركات التأمين، والتنسيق لمعالجة الملاحظات واستكمال المتطلبات.',
            },
            {
                icon: 'bi-exclamation-triangle',
                title: 'معالجة المطالبات المرفوضة',
                desc: 'تحليل أسباب الرفض، ومتابعة تصحيح الأخطاء واستكمال المستندات الداعمة، وإعادة تقديم المطالبات أو متابعة الاعتراضات متى كانت متاحة، وفق شروط وإجراءات شركات التأمين.',
            },
            {
                icon: 'bi-wallet2',
                title: 'متابعة السداد والمستحقات',
                desc: 'متابعة حالات سداد المطالبات، ورصد المستحقات المعلقة وفروقات المدفوعات، والتنسيق مع الإدارة المالية لدى المنشأة بشأن الحالات التي تحتاج إلى مراجعة أو تسوية.',
            },
            {
                icon: 'bi-graph-up-arrow',
                title: 'المتابعة والتقارير التشغيلية',
                desc: 'رصد مؤشرات الأداء المتعلقة بالموافقات والمطالبات والرفض والسداد، وإعداد تقارير دورية عبر Mila360 تساعد على متابعة سير العمل وتحديد فرص التحسين.',
            },
        ],

        workflowTag: 'خطوات البدء والتشغيل',
        workflowTitle: 'كيف نبدأ إدارة عمليات التأمين في منشأتك؟',
        workflowSubtitle: 'خمس خطوات واضحة لنقل المهام التأمينية إلى فريق مخصص يعمل وفق إجراءاتك المعتمدة.',
        onboarding: [
            {
                icon: 'bi-search',
                title: 'مراجعة دورة التأمين الحالية',
                desc: 'ندرس أنظمة منشأتك وشركات التأمين التي تتعامل معها، وحجم الموافقات والمطالبات، والتحديات التشغيلية وأسباب الرفض المتكررة، لتحديد الاحتياجات ومؤشرات الأداء.',
            },
            {
                icon: 'bi-file-text',
                title: 'تحديد نطاق العمل والإجراءات',
                desc: 'نحدد معك مسؤوليات الفريق والصلاحيات المطلوبة، ونعدّ إجراءات تشغيل قياسية (SOPs) تشمل المراجعة والتقديم والمتابعة والتصعيد.',
            },
            {
                icon: 'bi-person-badge',
                title: 'تجهيز الفريق وتدريبه',
                desc: 'نختار الكفاءات المناسبة وندربها على الأنظمة والإجراءات والمتطلبات التأمينية المعتمدة لدى منشأتك قبل بدء التشغيل.',
            },
            {
                icon: 'bi-play-circle',
                title: 'بدء التشغيل ومتابعة الجودة',
                desc: 'يبدأ الفريق تنفيذ المهام اليومية، مع متابعة دقة الملفات والالتزام بالإجراءات، وتقديم تقارير دورية عن سير العمل ومؤشرات الأداء.',
            },
            {
                icon: 'bi-graph-up',
                title: 'التحسين والتوسع',
                desc: 'نراجع النتائج وأسباب الرفض والتأخير معك بصورة دورية، لتطوير الإجراءات وتعديل حجم الفريق أو نطاق المهام عند الحاجة.',
            },
        ],

        kpisTag: 'مؤشرات الأداء عبر Mila360',
        kpisTitle: 'ما مؤشرات الأداء التي نتابعها معك؟',
        kpisSubtitle: 'تساعد مؤشرات الأداء على تحديد أسباب التأخير والرفض ومتابعة كفاءة الإجراءات التأمينية، وتُعرض النتائج المتفق عليها ضمن تقارير Mila360 الدورية:',
        kpis: [
            {
                icon: 'bi-stopwatch',
                metric: 'زمن تجهيز الموافقات',
                measure: 'المدة المستغرقة لإعداد الطلبات وتقديمها بعد اكتمال البيانات المطلوبة.',
            },
            {
                icon: 'bi-check2-square',
                metric: 'حالات الموافقات',
                measure: 'أعداد الطلبات المقبولة والمرفوضة والمعلقة وفق بيانات الجهات المعنية.',
            },
            {
                icon: 'bi-pie-chart',
                metric: 'معدل رفض المطالبات',
                measure: 'نسبة المطالبات المرفوضة وأسباب الرفض المسجلة.',
            },
            {
                icon: 'bi-hourglass-split',
                metric: 'المطالبات المعلقة',
                measure: 'عدد وقيمة المطالبات التي ما زالت قيد المعالجة أو المراجعة.',
            },
            {
                icon: 'bi-arrow-counterclockwise',
                metric: 'نتائج معالجة الرفض',
                measure: 'متابعة المطالبات التي جرى تصحيحها أو إعادة تقديمها أو الاعتراض عليها ونتائجها.',
            },
            {
                icon: 'bi-cash-coin',
                metric: 'حالات السداد',
                measure: 'متابعة المبالغ المسددة والمستحقات التي لم يُستكمل سدادها.',
            },
        ],
        securityNoteTitle: 'عمل عن بُعد بسرية وصلاحيات واضحة',
        securityNoteDesc: 'تتطلب إدارة المطالبات التأمينية التعامل مع بيانات صحية ومالية حساسة. لذلك يعمل فريق ميلاسيرف على الأنظمة المعتمدة لدى منشأتك وفق صلاحيات وصول محددة لكل دور وإجراءات واضحة لحماية المعلومات، وفق سياسات منشأتك ومتطلبات الخصوصية وحماية البيانات والضوابط التنظيمية المعمول بها.',

        sectorsTag: 'القطاعات الصحية',
        sectorsTitle: 'حلول إدارة الموافقات والمطالبات لمختلف قطاعات الرعاية الصحية',
        sectorsSubtitle: 'تدعم ميلاسيرف المنشآت الصحية التي تتعامل مع شركات التأمين، مع مراعاة اختلاف طبيعة العمليات ومتطلبات التغطية والمطالبات في كل قطاع.',
        sectors: [
            {
                icon: 'bi-hospital',
                label: 'المستشفيات والمجمعات الطبية',
                desc: 'متابعة أهلية المرضى والموافقات وتجهيز المطالبات ومعالجة الملاحظات وحالات الرفض.',
                img: 'Images/hospital.jpg',
            },
            {
                icon: 'bi-heart-pulse',
                label: 'العيادات والمراكز الطبية',
                desc: 'تنظيم طلبات الموافقات وتجهيز المطالبات المتعلقة بالخدمات والإجراءات الطبية ومتابعتها.',
                img: 'Images/Clinic.webp',
            },
            {
                icon: 'bi-eyedropper',
                label: 'المختبرات الطبية',
                desc: 'التحقق من متطلبات التغطية المتعلقة بالفحوصات وتجهيز المطالبات ومتابعة نتائجها.',
                img: 'Images/lab.jpg',
            },
            {
                icon: 'bi-capsule',
                label: 'الصيدليات وسلاسل الصيدليات',
                desc: 'دعم المعاملات التأمينية المتعلقة بالأدوية والخدمات المشمولة بالتغطية وفق العقود والإجراءات المعتمدة.',
                img: 'Images/Phramcy.jpg',
            },
            {
                icon: 'bi-house-heart',
                label: 'خدمات الرعاية المنزلية',
                desc: 'متابعة الأهلية والموافقات والمطالبات المرتبطة بالخدمات المشمولة بالتأمين.',
                img: 'Images/healthcare.jpg',
            },
            {
                icon: 'bi-laptop',
                label: 'منصات الرعاية الصحية',
                desc: 'دعم العمليات التأمينية للمنصات التي تتعامل مع شركات التأمين، وفق طبيعة خدماتها والأنظمة المستخدمة.',
                img: 'Images/platforms.jpg',
            },
        ],

        faqTitle: 'الأسئلة الشائعة عن إدارة الموافقات التأمينية والمطالبات الطبية',
        faqSubtitle: 'إجابات واضحة حول نطاق الخدمة، والعمل على أنظمة منشأتك، ومتابعة الرفض والمستحقات، وحماية البيانات.',
        faqs: [
            {
                q: 'ما الخدمات التي يقدمها فريق دعم التأمين في ميلاسيرف؟',
                a: 'يتولى الفريق المهام التشغيلية المرتبطة بالتحقق من الأهلية والتغطية التأمينية، وتجهيز الموافقات المسبقة ومتابعتها، وإعداد المطالبات وتقديمها، ومتابعة حالات الرفض والسداد، وفق نطاق الخدمة المتفق عليه.',
            },
            {
                q: 'هل تضمن ميلاسيرف قبول المطالبات الطبية؟',
                a: 'لا. تخضع قرارات قبول المطالبات واعتمادها وسدادها لشروط التغطية وإجراءات شركات التأمين. ويتمثل دور الفريق في مراجعة الملفات ومتابعتها ومعالجة الأخطاء القابلة للتصحيح، بما يساعد على الحد من الرفض المرتبط بالإجراءات التشغيلية.',
            },
            {
                q: 'هل يمكن للفريق العمل على أنظمة التأمين المستخدمة لدى منشأتي؟',
                a: 'نعم، يمكن للفريق العمل على أنظمة المنشأة والمنصات التأمينية المعتمدة، بعد تحديد الصلاحيات ومتطلبات الوصول والتدريب، وفق نطاق الخدمة المتفق عليه.',
            },
            {
                q: 'هل يمكن التعامل مع المطالبات المرفوضة السابقة؟',
                a: 'نعم، يمكن مراجعة المطالبات السابقة وتحليل أسباب رفضها، ومتابعة تصحيحها أو إعادة تقديمها أو الاعتراض عليها متى كانت الإجراءات والمدد المعتمدة تسمح بذلك.',
            },
            {
                q: 'هل يمكن طلب خدمة الموافقات التأمينية فقط؟',
                a: 'نعم. يمكن تخصيص نطاق الخدمة لإدارة الموافقات المسبقة، أو تجهيز المطالبات ومتابعتها، أو معالجة المطالبات المرفوضة، أو دعم دورة التأمين كاملة.',
            },
            {
                q: 'هل يتخذ الفريق قرارات قبول أو رفض التغطية التأمينية؟',
                a: 'لا. يقتصر دور الفريق على تنفيذ المهام التشغيلية والإدارية المتفق عليها، بينما تبقى قرارات التغطية والموافقة والسداد من اختصاص الجهات المخوّلة وفق الأنظمة والعقود المعتمدة.',
            },
            {
                q: 'كم يستغرق تجهيز فريق دعم التأمين؟',
                a: 'تُحدد مدة التجهيز بعد دراسة متطلبات منشأتك، وتختلف بحسب حجم الفريق وطبيعة المهام والأنظمة المستخدمة ومتطلبات التدريب والتأهيل.',
            },
            {
                q: 'كيف يمكن متابعة أداء الفريق وحالات المطالبات؟',
                a: 'عبر نظام Mila360 والتقارير التشغيلية المتفق عليها، التي تتيح متابعة مؤشرات الموافقات والمطالبات وحالات الرفض والسداد وفق نطاق الخدمة والبيانات المتاحة.',
            },
            {
                q: 'كيف تتعامل ميلاسيرف مع بيانات المرضى والمعلومات التأمينية؟',
                a: 'يعمل الفريق وفق صلاحيات الوصول والإجراءات المعتمدة لدى منشأتك، مع مراعاة متطلبات السرية وحماية البيانات الصحية والتأمينية والضوابط التنظيمية ذات الصلة.',
            },
            {
                q: 'هل يمكن تعديل حجم الفريق بعد بدء التشغيل؟',
                a: 'نعم، يمكن مراجعة حجم الفريق وتوزيع المهام ونطاق الخدمة وفق تطور حجم المعاملات التأمينية واحتياجات منشأتك، بالاتفاق بين الطرفين.',
            },
        ],
    },
    en: {
        lang: 'en',
        dir: 'ltr',
        pageTitle: 'Prior Authorisation & Medical Claims Management | Milaserv',
        crumbs: [
            { label: 'Home', to: '/en' },
            { label: 'Our Services', to: '/en/services' },
            { label: 'Prior Authorisation & Medical Claims Management', to: null },
        ],
        eyebrow: 'Prior authorisations and claims, managed by a dedicated team',
        title: 'Insurance Operations Support for Healthcare',
        lead: 'Milaserv provides dedicated remote teams to manage the administrative work behind prior authorisations and medical claims for healthcare organisations. Working within your systems and approved platforms, we support the process from eligibility checks and document preparation to insurer responses and payment follow-up without building an additional internal team.',
        primaryCta: 'Book a Consultation',
        secondaryCta: 'Contact Us',
        challengesTag: 'Operational Bottlenecks',
        challengesTitle: 'Support for the issues that slow insurance administration',
        challengesSubtitle: 'Operational errors and inconsistent follow-up can delay processing and make receivables harder to track. We help you address:',
        problemLabel: 'The Challenge',
        solutionLabel: 'How Milaserv Helps',
        challenges: [
            {
                id: 'delays',
                icon: 'bi-clock-history',
                title: 'Authorisation delays',
                problem: 'Slow follow-up on requests, insurer feedback, or missing details.',
                solution: 'Track outstanding requests, insurer feedback and missing information or documentation to reduce administrative delays.',
            },
            {
                id: 'errors',
                icon: 'bi-file-earmark-check',
                title: 'Errors and incomplete claims',
                problem: 'Claims submitted with missing items or avoidable issues.',
                solution: 'Review files before submission to catch avoidable issues.',
            },
            {
                id: 'denials',
                icon: 'bi-arrow-repeat',
                title: 'A growing denial backlog',
                problem: 'Unreviewed rejections and delayed corrections or appeals.',
                solution: 'Organise denial reviews and follow up on cases that can be corrected or appealed.',
            },
            {
                id: 'receivables',
                icon: 'bi-cash-stack',
                title: 'Limited visibility of receivables',
                problem: 'Unclear view of claim status, payments, and open balances.',
                solution: 'Track claim status, payments and outstanding amounts so you can see where follow-up is needed.',
            },
            {
                id: 'workload',
                icon: 'bi-people',
                title: 'Pressure on internal staff',
                problem: 'Heavy day-to-day insurance administration on internal teams.',
                solution: 'Take on agreed insurance administration tasks so your existing team can focus on its core responsibilities.',
            },
        ],

        scopeTag: 'Insurance Scope',
        scopeTitle: 'The insurance work your team can manage',
        scopeSubtitle: 'The scope can cover a single stage or the full insurance process. We agree responsibilities based on your requirements, systems and existing procedures.',
        stages: [
            {
                icon: 'bi-person-check',
                title: 'Eligibility and coverage checks',
                desc: 'We verify patient eligibility and available coverage, review the information required before services are provided, and follow up on missing details or cases that need clarification.',
            },
            {
                icon: 'bi-shield-check',
                title: 'Prior authorisation requests',
                desc: 'We prepare and submit requests through approved systems, track their status and coordinate additional documentation. Delayed requests are escalated through the process agreed with your organisation.',
            },
            {
                icon: 'bi-file-medical',
                title: 'Claims preparation and review',
                desc: 'We prepare claims, check that data and supporting documents are complete, and flag errors or duplicates before submission. Where medical coding or requirements relating to the services provided need clarification, we coordinate with the relevant specialists.',
            },
            {
                icon: 'bi-send-check',
                title: 'Claims submission and follow-up',
                desc: 'We submit claims through approved channels within the required timeframes, then track insurer responses and coordinate the follow-up needed to address insurer feedback and meet outstanding requirements.',
            },
            {
                icon: 'bi-exclamation-triangle',
                title: 'Denial management',
                desc: "We analyse denial reasons, follow up on corrections and supporting documentation, and resubmit claims or follow up on available appeals in line with the insurer's rules and procedures.",
            },
            {
                icon: 'bi-wallet2',
                title: 'Payment and receivables follow-up',
                desc: 'Our team tracks payment status, flags outstanding balances and payment discrepancies, and works with your finance department on cases that need review or settlement.',
            },
            {
                icon: 'bi-graph-up-arrow',
                title: 'Operational reporting',
                desc: 'We track agreed measures across authorisations, claims, denials and payment status, and provide regular reports through Mila360 to show progress and highlight opportunities for improvement.',
            },
        ],

        workflowTag: 'Setup & Launch',
        workflowTitle: 'From your current workflow to a managed service',
        workflowSubtitle: 'Five structured steps to transition insurance administration to a dedicated team.',
        onboarding: [
            {
                icon: 'bi-search',
                title: 'Review the insurance process',
                desc: 'We assess your systems, the insurers you work with, authorisation and claims volumes, operational challenges and recurring denial reasons. This helps define the support needed and the performance measures to track.',
            },
            {
                icon: 'bi-file-text',
                title: 'Agree responsibilities and procedures',
                desc: 'We define team responsibilities and access permissions together, then prepare standard operating procedures (SOPs) for review, submission, follow-up and escalation.',
            },
            {
                icon: 'bi-person-badge',
                title: 'Recruit and prepare your team',
                desc: 'We select suitable specialists and train them on your systems, approved procedures and insurance requirements before work begins.',
            },
            {
                icon: 'bi-play-circle',
                title: 'Launch with quality monitoring',
                desc: 'The team begins its daily work while we monitor file accuracy and adherence to approved procedures. Regular reports show progress and agreed performance measures.',
            },
            {
                icon: 'bi-graph-up',
                title: 'Review results and adjust support',
                desc: 'We review results, denial reasons and delays with you regularly, refine procedures and agree any changes to team size or responsibilities.',
            },
        ],

        kpisTag: 'Mila360 Visibility',
        kpisTitle: 'Visibility into requests, claims and outstanding balances',
        kpisSubtitle: 'Agreed results appear in regular Mila360 reports based on your service scope and available data:',
        kpis: [
            {
                icon: 'bi-stopwatch',
                metric: 'Authorisation preparation time',
                measure: 'Time taken to prepare and submit a request once all required information is complete.',
            },
            {
                icon: 'bi-check2-square',
                metric: 'Authorisation status',
                measure: "Numbers of approved, declined and pending requests, based on the relevant parties' records.",
            },
            {
                icon: 'bi-pie-chart',
                metric: 'Claim denial rate',
                measure: 'The proportion of claims denied and the recorded reasons for denial.',
            },
            {
                icon: 'bi-hourglass-split',
                metric: 'Pending claims',
                measure: 'The number and value of claims still being processed or reviewed.',
            },
            {
                icon: 'bi-arrow-counterclockwise',
                metric: 'Denial management outcomes',
                measure: 'Claims corrected, resubmitted or appealed, and the results of those actions.',
            },
            {
                icon: 'bi-cash-coin',
                metric: 'Payment status',
                measure: 'Amounts paid and outstanding balances that have not been fully settled.',
            },
        ],
        securityNoteTitle: 'Remote support with defined access and confidentiality',
        securityNoteDesc: "Insurance administration involves sensitive health and financial information. Our team works in your approved systems, with access permissions defined for each role and clear information protection procedures aligned with your organisation's policies and applicable privacy, data protection and regulatory requirements.",

        sectorsTag: 'Healthcare Settings',
        sectorsTitle: 'Support across healthcare settings',
        sectorsSubtitle: 'We work with healthcare organisations that deal with insurers, adapting the scope to their services, coverage requirements and insurance processes.',
        sectors: [
            {
                icon: 'bi-hospital',
                label: 'Hospitals and medical centres',
                desc: 'Support patient eligibility checks and authorisations, prepare claims, and follow up on insurer feedback and denials.',
                img: 'Images/hospital.jpg',
            },
            {
                icon: 'bi-heart-pulse',
                label: 'Clinics and medical practices',
                desc: 'Organise authorisation requests and prepare and track claims for medical services and procedures.',
                img: 'Images/Clinic.webp',
            },
            {
                icon: 'bi-eyedropper',
                label: 'Medical laboratories',
                desc: 'Check coverage requirements for tests, prepare claims and follow up on their outcomes.',
                img: 'Images/lab.jpg',
            },
            {
                icon: 'bi-capsule',
                label: 'Pharmacies and pharmacy chains',
                desc: 'Support insurance administration for covered medicines and services, in line with the applicable contracts and approved procedures.',
                img: 'Images/Phramcy.jpg',
            },
            {
                icon: 'bi-house-heart',
                label: 'Home healthcare providers',
                desc: 'Track eligibility, authorisations and claims for home healthcare services covered by insurance.',
                img: 'Images/healthcare.jpg',
            },
            {
                icon: 'bi-laptop',
                label: 'Healthcare platforms',
                desc: 'Support platforms that work with insurers, with responsibilities defined around their services and the systems they use.',
                img: 'Images/platforms.jpg',
            },
        ],

        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Clear answers on scope, existing systems, prior denials, reporting through Mila360, and data security.',
        faqs: [
            {
                q: 'What can the insurance support team take care of?',
                a: 'Depending on the agreed scope, our team handles eligibility and coverage checks, prepares and tracks prior authorisation requests, prepares and submits claims, and follows up on denials and payment status.',
            },
            {
                q: 'Do you guarantee that claims will be accepted or paid?',
                a: 'No. Claim acceptance, approval and payment depend on coverage terms and insurer procedures. We review files, coordinate corrections and follow up on cases to help reduce denials linked to avoidable administrative errors.',
            },
            {
                q: 'Can your team use our existing insurance systems?',
                a: "Yes. The team can work in your organisation's systems and approved insurance platforms. We confirm access requirements and permissions and complete the necessary training within the agreed service scope.",
            },
            {
                q: 'Can you review claims that were denied before we started working together?',
                a: 'Yes. We can review previous denials and analyse their causes, then follow up on corrections, resubmissions or appeals where the applicable procedures and time limits still allow.',
            },
            {
                q: 'Can we use Milaserv for prior authorisations only?',
                a: "Yes. The service can cover prior authorisations, claims preparation and follow-up, denial management, or the full insurance process. We agree the scope based on your organisation's needs.",
            },
            {
                q: 'Does your team decide whether coverage or payment is approved?',
                a: 'No. Our team carries out the agreed administrative and operational tasks. Coverage, authorisation and payment decisions remain with the parties authorised to make them under the applicable regulations and contracts.',
            },
            {
                q: 'How long does it take to prepare the team?',
                a: 'Timing is confirmed after we review your requirements. It depends on team size, the tasks involved, your systems and the training and preparation needed.',
            },
            {
                q: 'How can we track team performance and claims status?',
                a: 'Agreed KPIs and operational reports in Mila360 show progress across authorisations, claims, denials and payments, subject to the service scope and available data.',
            },
            {
                q: 'How do you handle patient and insurance information?',
                a: 'We follow your approved access permissions and procedures for handling patient and insurance information, in line with relevant confidentiality, data protection and regulatory requirements.',
            },
            {
                q: 'Can we change the team size after launch?',
                a: 'Yes. We can review staffing, task allocation and service scope as your transaction volumes and operational needs change. Any changes are agreed between Milaserv and your organisation.',
            },
        ],
    },
};

export default function InsuranceAdministrationPage({ initialLang }) {
    const { pathname } = useLocation();
    const resolvedLang =
        initialLang === 'en' || pathname === '/en' || pathname.startsWith('/en/')
            ? 'en'
            : 'ar';

    const [activeChallenge, setActiveChallenge] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);

    const data = CONTENT[resolvedLang];
    const currentChallenge = data.challenges[activeChallenge];

    useEffect(() => {
        document.title = data.pageTitle;
        document.documentElement.lang = data.lang;
        document.documentElement.dir = data.dir;
    }, [data]);

    return (
        <div dir={data.dir} lang={data.lang} className="faq-page svc-detail-page">
            {/* ================= HERO ================= */}
            <section
                className="page-hero svc-detail-hero"
                id="top"
                style={{ '--hero-bg': 'url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80")' }}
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

            {/* ================= 1. CHALLENGE -> SOLUTION DIAGNOSTIC ================= */}
            <section className="svc-studio-section" id="challenges">
                <div className="container">
                    <div className="svc-minimal-head" data-reveal>
                        <span className="faq-eyebrow-pill">{data.challengesTag}</span>
                        <h2>{data.challengesTitle}</h2>
                        <p>{data.challengesSubtitle}</p>
                    </div>

                    <div className="row g-4 align-items-stretch">
                        <div className="col-lg-5">
                            <div className="d-flex flex-column gap-2" role="tablist" aria-label={data.challengesTag}>
                                {data.challenges.map((item, idx) => {
                                    const active = activeChallenge === idx;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            className={`ins-diag-btn ${active ? 'is-active' : ''}`}
                                            onClick={() => setActiveChallenge(idx)}
                                        >
                                            <i className={`bi ${item.icon}`} aria-hidden="true" />
                                            <span className="ins-diag-btn__label">{item.title}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="ins-diag-panel h-100" role="tabpanel" key={currentChallenge.id}>
                                <div className="d-flex align-items-center gap-3 mb-4">
                                    <span className="faq-dark-icon-badge" aria-hidden="true">
                                        <i className={`bi ${currentChallenge.icon}`} />
                                    </span>
                                    <h3 className="m-0 fs-4">{currentChallenge.title}</h3>
                                </div>

                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="ins-diag-box ins-diag-box--problem h-100">
                                            <span className="ins-diag-tag">
                                                <i className="bi bi-exclamation-circle" aria-hidden="true" />
                                                {data.problemLabel}
                                            </span>
                                            <p>{currentChallenge.problem}</p>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="ins-diag-box ins-diag-box--solution h-100">
                                            <span className="ins-diag-tag">
                                                <i className="bi bi-check-circle-fill" aria-hidden="true" />
                                                {data.solutionLabel}
                                            </span>
                                            <p>{currentChallenge.solution}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 2. 7-STAGE INSURANCE CYCLE ================= */}
            <section className="svc-studio-section svc-studio-section--alt" id="scope">
                <div className="container">
                    <div className="svc-minimal-head" data-reveal>
                        <span className="faq-eyebrow-pill">{data.scopeTag}</span>
                        <h2>{data.scopeTitle}</h2>
                        <p>{data.scopeSubtitle}</p>
                    </div>

                    <div className="svc-matrix-grid">
                        {data.stages.map((item, idx) => (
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

            {/* ================= 3. SEPARATED 5-STEP ONBOARDING FLOW ================= */}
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

            {/* ================= 4. ALL 6 KPIS VISIBLE + DATA GOVERNANCE ================= */}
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

                    <p className="svc-compliance-note mt-4" data-reveal>
                        <i className="bi bi-shield-check" aria-hidden="true" />
                        <span>
                            <strong>{data.securityNoteTitle}:</strong> {data.securityNoteDesc}
                        </span>
                    </p>
                </div>
            </section>

            {/* ================= 6. FAQ ================= */}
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