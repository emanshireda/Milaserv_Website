// src/components/EventsSlider.jsx
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../data/events';
import { publicAsset } from '../utils/publicAsset';

export default function EventsSlider({ lang = 'ar', labels }) {
  const ref = useRef(null);
  const rtl = lang === 'ar';

  const scrollBy = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector('.cr-event');
    const step = (card ? card.offsetWidth : 320) + 20;
    // In RTL, scrollLeft is negative and "next" moves toward the left.
    const sign = dir === 'next' ? 1 : -1;
    el.scrollBy({ left: sign * step * (rtl ? -1 : 1), behavior: 'smooth' });
  };

  return (
    <div className="cr-events">
      <div className="cr-events__bar">
        <div className="cr-events__arrows">
          <button type="button" className="cr-arrow" onClick={() => scrollBy('prev')} aria-label={labels.prev}>
            <i className={`bi ${rtl ? 'bi-arrow-right' : 'bi-arrow-left'}`} aria-hidden="true" />
          </button>
          <button type="button" className="cr-arrow" onClick={() => scrollBy('next')} aria-label={labels.next}>
            <i className={`bi ${rtl ? 'bi-arrow-left' : 'bi-arrow-right'}`} aria-hidden="true" />
          </button>
        </div>
        <Link to="/blog#events" className="btn btn-brand cr-events__more">
          {labels.more}
         <i className={`bi ${rtl ? 'bi-arrow-left' : 'bi-arrow-right'}`} style={{ marginInlineStart: 10 }} aria-hidden="true" />
        </Link>
      </div>

      <div className="cr-events__track" ref={ref}>
        {EVENTS.map((item) => {
          const ev = item[lang];
          return (
            <article className="cr-event" key={item.id}>
              <div className="cr-event__media">
                {item.image ? (
                  <img src={publicAsset(item.image)} alt={ev.title} loading="lazy" />
                ) : (
                  <span className="cr-event__ph" aria-hidden="true"><i className="bi bi-calendar-event" /></span>
                )}
                <span className="cr-event__cat">{ev.category}</span>
              </div>
              <div className="cr-event__body">
                <div className="cr-event__meta">
                  <span><i className="bi bi-calendar3" aria-hidden="true" /> {ev.date}</span>
                  <span><i className="bi bi-geo-alt" aria-hidden="true" /> {ev.place}</span>
                </div>
                <h3>{ev.title}</h3>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
