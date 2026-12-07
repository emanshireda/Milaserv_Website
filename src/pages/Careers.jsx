// src/pages/Careers.jsx
// <Careers lang="ar" /> at /careers, <Careers lang="en" /> at /en/careers.
// Sections: Hero, Our Values (hidden cards), Build Your Future, Job Vacancies, Events slider.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREERS_CONTENT } from '../data/careersContent';
import EventsSlider from '../components/EventsSlider';
import FinalCTA from '../components/FinalCTA';
import '../styles/careers.css';

export default function Careers({ lang = 'ar' }) {
  const c = CAREERS_CONTENT[lang];
  const base = lang === 'en' ? '/en' : '';
  const rtl = c.dir === 'rtl';
  const [openValue, setOpenValue] = useState(null);
  const [dept, setDept] = useState('ALL');

  const departments = ['ALL', ...Array.from(new Set(c.jobs.items.map((j) => j.department)))];
  const jobs = c.jobs.items.filter((j) => dept === 'ALL' || j.department === dept);
  const arrow = rtl ? 'bi-arrow-up-left' : 'bi-arrow-up-right';

  return (
    <div dir={c.dir} lang={c.lang} className="careers-page">
      {/* 1. HERO */}
      {/* Same look as the Services/Home heroes: image under a navy-teal gradient, text on top */}
      <header
        className="cr-hero"
        style={{
          backgroundImage: `linear-gradient(115deg, rgba(7, 24, 44, 0.90) 30%, rgba(11, 100, 118, 0.65) 50%, rgba(8, 25, 44, 0.95) 100%), url("https://images.unsplash.com/photo-1764810815228-b7f9432eec5c?auto=format&fit=crop&w=1600&q=80")`,
        }}
      >
        <span className="cr-blob cr-blob--a" aria-hidden="true" />
        <div className="container">
          <div className="cr-hero__text" data-reveal>
            <span className="cr-pill"><span className="cr-pill__dot" aria-hidden="true" />{c.hero.eyebrow}</span>
            <h1>{c.hero.title1} <span className="cr-grad">{c.hero.title2}</span></h1>
            <p>{c.hero.text}</p>
            <div className="cr-hero__actions">
              <a href={`#${c.jobs.id}`} className="btn btn-brand btn-lg">
                {c.hero.primary}<i className={`bi ${arrow}`} style={{ marginInlineStart: 10 }} aria-hidden="true" />
              </a>
              <Link to={`${base}/contact`} className="btn btn-outline-light btn-lg">{c.hero.secondary}</Link>
            </div>
          </div>
        </div>
      </header>

      {/* 2. OUR VALUES: hidden cards */}
      <section className="cr-section cr-values" id="values">
        <div className="container">
          <div className="cr-head" data-reveal>
            <span className="cr-tag"><span className="cr-tag__dot" aria-hidden="true" />{c.values.tag}</span>
            <h2>{c.values.title}</h2>
            <p className="cr-hint"><i className="bi bi-hand-index-thumb" aria-hidden="true" /> {c.values.hint}</p>
          </div>
          <div className="cr-values__grid">
            {c.values.items.map((v, i) => {
              const open = openValue === i;
              return (
                <button
                  type="button"
                  key={v.title}
                  className={`cr-vcard ${open ? 'is-open' : ''}`}
                  aria-expanded={open}
                  onClick={() => setOpenValue(open ? null : i)}
                  onBlur={() => open && setOpenValue(null)}
                  data-reveal
                >
                  <span className="cr-vcard__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cr-vcard__front">
                    <i className={`bi ${v.icon} cr-vcard__icon`} aria-hidden="true" />
                    <span className="cr-vcard__title">{v.title}</span>
                    <span className="cr-vcard__plus" aria-hidden="true"><i className="bi bi-plus-lg" /></span>
                  </span>
                  <span className="cr-vcard__reveal">
                    <span className="cr-vcard__rtitle">{v.title}</span>
                    <span className="cr-vcard__desc">{v.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BUILD YOUR FUTURE */}
      <section className="cr-section cr-future" id="future">
        <div className="container">
          <div className="cr-future__grid">
            <div className="cr-future__intro" data-reveal>
              <span className="cr-tag"><span className="cr-tag__dot" aria-hidden="true" />{c.future.tag}</span>
              <h2>{c.future.title}</h2>
              <p>{c.future.text}</p>
              <h3 className="cr-future__gain">{c.future.gainTitle}</h3>
            </div>
            <ol className="cr-gain">
              {c.future.items.map((g, i) => (
                <li className="cr-gain__item" key={g.title} data-reveal>
                  <span className="cr-gain__icon"><i className={`bi ${g.icon}`} aria-hidden="true" /></span>
                  <div>
                    <h4>{g.title}</h4>
                    <p>{g.desc}</p>
                  </div>
                  <span className="cr-gain__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* JOB VACANCIES (kept) */}
      <section className="cr-section cr-jobs" id={c.jobs.id}>
        <div className="container">
          <div className="cr-head" data-reveal>
            <span className="cr-tag"><span className="cr-tag__dot" aria-hidden="true" />{c.jobs.tag}</span>
            <h2>{c.jobs.title}</h2>
            <p>{c.jobs.text}</p>
          </div>
          <div className="cr-filters" role="tablist">
            {departments.map((d) => (
              <button
                type="button"
                key={d}
                className={`cr-chip ${dept === d ? 'is-active' : ''}`}
                onClick={() => setDept(d)}
              >
                {d === 'ALL' ? c.jobs.all : d}
              </button>
            ))}
          </div>
          {jobs.length === 0 ? (
            <p className="cr-empty">{c.jobs.empty}</p>
          ) : (
            <div className="cr-joblist">
              {jobs.map((j) => (
                <article className="cr-job" key={j.id}>
                  <div className="cr-job__main">
                    <h3>{j.title}</h3>
                    <p>{j.summary}</p>
                    <div className="cr-job__meta">
                      <span><i className="bi bi-briefcase" aria-hidden="true" /> {j.department}</span>
                      <span><i className="bi bi-clock" aria-hidden="true" /> {j.type}</span>
                      <span><i className="bi bi-geo-alt" aria-hidden="true" /> {j.location}</span>
                    </div>
                  </div>
                  <Link to={`${base}/contact`} className="btn btn-brand cr-job__apply">
                    {c.jobs.apply}<i className={`bi ${arrow}`} style={{ marginInlineStart: 10 }} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* EVENTS SLIDER (kept) + Show more -> /blog#events */}
      <section className="cr-section cr-events-section" id="events">
        <div className="container">
          <div className="cr-head" data-reveal>
            <span className="cr-tag"><span className="cr-tag__dot" aria-hidden="true" />{c.events.tag}</span>
            <h2>{c.events.title}</h2>
          </div>
          <EventsSlider lang={lang} labels={c.events} />
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
