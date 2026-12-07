import React, { useEffect, useState } from 'react';
import { publicAsset } from '../utils/publicAsset';
import './ReviewsSection.css';

const reviews = [
  {
    rating: '4.9',
    company: { en: 'United Pharmacy', ar: 'صيدلية المتحدة' },
    author: { en: 'Dr. Mohamed Elhanboshy', ar: 'د. محمد الحنبوشي' },
    title: { en: 'E-Marketing Manager', ar: 'مدير التسويق الإلكتروني' },
    category: { en: 'Ecommerce', ar: 'تجارة إلكترونية' },
    quote: {
      en: 'Since 2022, Milaserv has been our offshore partner for digital marketing and e-commerce. Their team combines fast execution with a strong understanding of e-commerce marketing, contributing directly to improved campaign performance and measurable growth in online sales.',
      ar: 'منذ عام 2022، نعمل مع Milaserv كشريك داعم للتسويق الرقمي والتجارة الإلكترونية. يتميز فريقهم بسرعة التنفيذ وفهم قوي لمتطلبات التسويق الرقمي، وقد أسهموا بشكل مباشر في تحسين أداء الحملات وتحقيق نمو ملموس في المبيعات أونلاين.',
    },
    image: 'Images/Logounited.png',
  },
  {
    rating: '4.9',
    company: { en: 'United Pharmacy', ar: 'صيدلية المتحدة' },
    author: { en: 'Dr. Essam Elgamal', ar: 'د. عصام الجمل' },
    title: { en: 'Operation Manager', ar: 'مدير العمليات' },
    category: { en: 'Ecommerce', ar: 'تجارة إلكترونية' },
    quote: {
      en: 'Our collaboration with Milaserv supports our daily e-commerce operations. Their team is distinguished by the ability to manage operational volumes, strong adherence to processes, and fast handling of online operational requirements. This partnership has helped us maintain operational stability, improve execution efficiency, and support business scalability.',
      ar: 'تعاوننا مع ميلاسيرف لدعم عمليات التجارة الإلكترونية اليومية. يتميز فريقهم بالقدرة على إدارة الأحجام التشغيلية، والالتزام بالإجراءات، وسرعة التعامل مع متطلبات التشغيل أونلاين. وقد ساعدنا هذا التعاون في الحفاظ على استقرار العمليات، وتحسين كفاءة التنفيذ، ودعم قابلية التوسع في الأعمال.',
    },
    image: 'Images/Logounited.png',
  },
  {
    rating: '5',
    company: { en: 'Milaserv / GBO Awards 2024', ar: 'Milaserv / GBO Awards 2024' },
    author: { en: 'Dr. Moustafa Salem', ar: 'د. مصطفى سالم' },
    title: { en: 'General Manager', ar: 'المدير العام' },
    category: { en: 'GBO Awards', ar: 'GBO Awards' },
    quote: {
      en: "Winning the GBO Award for Best Customer Service Provider in Saudi Arabia is a proud milestone for Milaserv. This achievement reflects our team's commitment to operational excellence, service quality, and client success. It reinforces our mission to deliver reliable, high-performance customer service solutions to the Saudi market.",
      ar: 'يمثل فوز فريق ميلاسيرف بجائزة GBO لأفضل مزود لخدمات العملاء في المملكة العربية السعودية محطة فخر مهمة في مسيرتنا. ويعكس هذا الإنجاز التزام فريقنا بالتميز التشغيلي، وجودة الخدمة، ونجاح عملائنا. كما يؤكد التزامنا بتقديم حلول خدمة عملاء موثوقة وعالية الأداء للسوق السعودي.',
    },
    image: 'Images/prize.png',
  },
  {
    rating: '5',
    company: { en: 'United Pharmacy', ar: 'صيدلية المتحدة' },
    author: { en: 'Dr. Soliman Mohamed', ar: 'د. سليمان محمد' },
    title: { en: 'Head of e-commerce', ar: 'رئيس قسم التجارة الإلكترونية' },
    category: { en: 'Ecommerce', ar: 'تجارة إلكترونية' },
    quote: {
      en: "We've been working with Milaserv as our offshore partner since 2022, and it has been a truly positive experience. Their team shows genuine commitment, high-quality execution, and a strong sense of partnership. Milaserv has played an important role in supporting our growth and success.",
      ar: 'نعمل مع شركة ميلاسيرف كشريك أساسي منذ عام 2022، وقد اتسم التعاون معهم بالاحترافية العالية والاستقرار التشغيلي. يتميز فريق ميلاسيرف بجودة التنفيذ، والالتزام، ونهج واضح قائم على شراكة حقيقية. وقد أسهمت خدماتهم بشكل ملموس في دعم نمو أعمالنا وتحقيق أهدافنا.',
    },
    image: 'Images/Logounited.png',
  },
  {
    rating: '4.9',
    company: { en: 'Quds Polyclinic', ar: 'مجمع القدس الطبي' },
    author: { en: 'Mr. Khaled Abdelhafez', ar: 'أ. خالد عبد الحافظ' },
    title: { en: 'Medical Manager', ar: 'مدير طبي' },
    category: { en: 'Health Care', ar: 'صحة عامة' },
    quote: {
      en: 'Milaserv team is distinguished by high accuracy and strong commitment, ensuring a smooth patient experience and improved service quality. This collaboration has contributed to enhanced operational efficiency, reduced pressure on medical staff, and improved patient satisfaction, making Milaserv a trusted partner in daily medical operations.',
      ar: 'يتميز فريق ميلاسيرف بالدقة العالية، والالتزام، والقدرة على إدارة حجم كبير من المواعيد بكفاءة. هذا التعاون ساهم بشكل مباشر في رفع كفاءة التشغيل، تقليل الضغط على الطاقم الطبي، وتحسين رضا المرضى، مما يجعل ميلاسيرف شريكًا موثوقًا في إدارة العمليات الطبية.',
    },
    image: 'Images/Logo2.png',
  },
  {
    rating: '4.9',
    company: { en: 'CyberAgora', ar: 'سايبر أجورا (التجمع الرقمي)' },
    author: { en: 'Omar Yassin', ar: 'عمر ياسين' },
    title: { en: 'CEO', ar: 'المدير التنفيذي' },
    category: { en: 'Technology', ar: 'تكنولوجيا معلومات' },
    quote: {
      en: 'When we were building our sales function at Cyber Agora, Milaserv played a key role in supporting us from the very beginning. Their team helped us set up a structured sales operation, provided dedicated resources, and ensured a smooth start. Milaserv proved to be a reliable partner who understood our needs and supported our early growth.',
      ar: 'عند تأسيس قسم المبيعات في شركة سايبر أجورا، لعبت ميلاسيرف دورًا محوريًا في دعمنا منذ البداية. ساعدنا فريقهم في بناء منظومة مبيعات منظمة، وتوفير موارد مخصصة، وضمان انطلاقة سلسة للعمل. وقد أثبتت ميلاسيرف أنها شريك موثوق يفهم احتياجاتنا ويدعم نمونا في المراحل الأولى.',
    },
    image: 'Images/Logo3.webp',
  },
];

export default function ReviewsSection({ isEnglish = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImage, setFailedImage] = useState('');
  const review = reviews[activeIndex];
  const direction = isEnglish ? 'ltr' : 'rtl';

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const showReview = (index) => {
    setActiveIndex((index + reviews.length) % reviews.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showReview(activeIndex + (isEnglish ? 1 : -1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showReview(activeIndex + (isEnglish ? -1 : 1));
    }
  };

  const company = isEnglish ? review.company.en : review.company.ar;
  const imageAvailable = review.image && failedImage !== review.image;

  return (
    <section
      className="section reviews-section"
      id="reviews"
      dir={direction}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) setIsPaused(false);
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
          && !event.currentTarget.matches(':hover')
        ) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      aria-label={isEnglish ? 'Customer reviews' : 'آراء العملاء'}
    >
      <div className="container">
        <header className="reviews-header" data-reveal>
          <span className="reviews-eyebrow">{isEnglish ? 'Reviews' : 'آراء عملائنا'}</span>
          <h2>{isEnglish ? 'Success Stories That Inspire' : 'قصص نجاح تُلهم'}</h2>
          <p>
            {isEnglish
              ? 'Behind every partnership is a story of collaboration, growth, and measurable results'
              : 'وراء كل شراكة هناك قصة تعاون ونمو ونتائج قابلة للقياس'}
          </p>
        </header>

        <article className="reviews-card" data-reveal>
          <div className="reviews-card__content" key={`review-${activeIndex}`}>
            <div className="reviews-card__rating">
              <span className="reviews-card__stars" aria-hidden="true">★★★★★</span>
              <span className="reviews-card__score" aria-label={isEnglish ? `${review.rating} out of 5` : `${review.rating} من 5`}>
                {review.rating} <span aria-hidden="true">★</span>
              </span>
            </div>
            <span className="reviews-card__category">
              {isEnglish ? review.category.en : review.category.ar}
            </span>
            <blockquote className="reviews-card__quote">
              “{isEnglish ? review.quote.en : review.quote.ar}”
            </blockquote>
            <hr className="reviews-card__divider" />
            <div className="reviews-card__footer">
              <div className="reviews-card__author">
                <h3>{isEnglish ? review.author.en : review.author.ar}</h3>
                <p>{isEnglish ? review.title.en : review.title.ar}</p>
              </div>
              <div className="reviews-card__controls">
                <div className="reviews-card__nav">
                  <button
                    type="button"
                    className="reviews-arrow"
                    onClick={() => showReview(activeIndex - 1)}
                    aria-label={isEnglish ? 'Previous review' : 'الرأي السابق'}
                  >
                    <i className={`bi ${isEnglish ? 'bi-arrow-left' : 'bi-arrow-right'}`} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="reviews-arrow"
                    onClick={() => showReview(activeIndex + 1)}
                    aria-label={isEnglish ? 'Next review' : 'الرأي التالي'}
                  >
                    <i className={`bi ${isEnglish ? 'bi-arrow-right' : 'bi-arrow-left'}`} aria-hidden="true" />
                  </button>
                </div>
                <div className="reviews-dots" role="group" aria-label={isEnglish ? 'Choose a review' : 'اختر رأيًا'}>
                  {reviews.map((item, index) => (
                    <button
                      type="button"
                      key={`${item.author.en}-${index}`}
                      className={`reviews-dot${index === activeIndex ? ' is-active' : ''}`}
                      onClick={() => showReview(index)}
                      aria-label={isEnglish ? `Review ${index + 1} of ${reviews.length}` : `الرأي ${index + 1} من ${reviews.length}`}
                      aria-current={index === activeIndex ? 'true' : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="reviews-card__visual" key={`visual-${activeIndex}`}>
            <div className="reviews-card__visual-frame">
              <span className="reviews-card__visual-glow" aria-hidden="true" />
              {imageAvailable ? (
                <img
                  src={publicAsset(review.image)}
                  alt={company}
                  className="reviews-card__logo"
                  onError={() => setFailedImage(review.image)}
                />
              ) : (
                <div className="reviews-card__fallback" role="img" aria-label={company}>
                  <span className="reviews-card__fallback-mark" aria-hidden="true">M</span>
                  <span>{company}</span>
                </div>
              )}
              <span className="reviews-card__company">{company}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
