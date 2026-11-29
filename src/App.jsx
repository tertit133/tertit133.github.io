import { useEffect, useRef, useState } from 'react';
import { profile, stack, skills, qualities, offers, experience, education, languages } from './data/profile.js';
import { projects } from './data/projects.js';
import {
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
  MailIcon,
  PhoneIcon,
  DownloadIcon,
  ExternalIcon,
  TelegramIcon,
  GitHubIcon,
} from './icons.jsx';

const NAV = [
  { id: 'about', label: 'Обо мне' },
  { id: 'experience', label: 'Опыт' },
  { id: 'skills', label: 'Навыки' },
  { id: 'projects', label: 'Проекты' },
  { id: 'work', label: 'Сотрудничество' },
  { id: 'contacts', label: 'Контакты' },
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#f6f7fb');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* приватный режим — просто не запоминаем */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function Header() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  // Мобильное меню закрывается по Escape и по нажатию за пределами шапки.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header className="header" ref={headerRef}>
      <div className="container header__inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          {profile.photo ? (
            <img className="logo__photo" src={profile.photo} alt="" aria-hidden="true" width="32" height="32" />
          ) : (
            <span className="logo__mark">{profile.initials}</span>
          )}
          <span className="logo__text">{profile.name}</span>
        </a>

        <nav id="site-nav" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Разделы сайта">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="site-nav"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__avatar" aria-hidden="true">
          {profile.photo ? (
            <img className="hero__photo" src={profile.photo} alt="" />
          ) : (
            profile.initials
          )}
        </div>
        <p className="hero__status">
          <span className="dot" /> Открыт к предложениям и заказам
        </p>
        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__lead">{profile.tagline}</p>
        <ul className="chips" aria-label="Языки программирования">
          {stack.map((s) => (
            <li key={s.name} className="chip">
              {s.name}
            </li>
          ))}
        </ul>
        <div className="hero__cta">
          <a className="btn btn--primary" href={profile.telegram} target="_blank" rel="noreferrer">
            <TelegramIcon /> Написать в Telegram
          </a>
          {/* Основная часть кнопки — русское резюме, «EN» рядом — английское */}
          <div className="btn-split">
            <a className="btn" href={profile.resume.ru} target="_blank" rel="noreferrer">
              <DownloadIcon /> Резюме (PDF)
            </a>
            <a
              className="btn"
              href={profile.resume.en}
              target="_blank"
              rel="noreferrer"
              hrefLang="en"
              lang="en"
              aria-label="EN: resume in English (PDF)"
              title="Resume in English (PDF)"
            >
              EN
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <h2 className="section__title">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function SkillCards({ items }) {
  return (
    <ul className="stack">
      {items.map((s) => (
        <li key={s.name} className="card stack__item">
          <span className="stack__name">{s.name}</span>
          <span className="muted">{s.note}</span>
        </li>
      ))}
    </ul>
  );
}

function Projects() {
  if (projects.length === 0) {
    return (
      <div className="empty card">
        <p className="empty__title">Проекты скоро появятся здесь</p>
        <p className="muted">Сейчас готовлю их к публикации. Пока можно заглянуть в мой GitHub.</p>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
          <GitHubIcon /> github.com/{profile.githubHandle}
        </a>
      </div>
    );
  }

  return (
    <div className="projects">
      {projects.map((p) => (
        <article key={p.title} className={`card project${p.featured ? ' project--featured' : ''}`}>
          {p.image && (
            <img
              className="project__img"
              src={p.image}
              alt={p.imageAlt || `Скриншот проекта ${p.title}`}
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
            />
          )}
          <div className="project__body">
            {p.kind && <p className="label">{p.kind}</p>}
            <h3>{p.title}</h3>
            <p className="muted">{p.description}</p>
            {p.highlights?.length > 0 && (
              <ul className="project__highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <ul className="chips chips--small">
              {p.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
            <div className="project__links">
              {p.code && (
                <a href={p.code} target="_blank" rel="noreferrer">
                  <GitHubIcon /> Код на GitHub
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer">
                  <ExternalIcon /> Демо
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function Experience() {
  const credit = education.photoCredit;

  return (
    <>
      <h3 className="subhead">Опыт работы</h3>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.role}-${job.org}`} className="card job">
            <div className="job__head">
              <div>
                <h4 className="job__role">{job.role}</h4>
                <p className="job__org">{job.org}</p>
              </div>
              <span className="job__period">{job.period}</span>
            </div>
            <ul className="job__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="subhead">Образование и языки</h3>
      <div className="edu-grid">
        <article className="card edu">
          <figure className="edu__media">
            <img
              className="edu__img"
              src={education.photo}
              alt={education.photoAlt}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
            {credit && (
              <figcaption className="edu__credit">
                Фото:{' '}
                <a href={credit.source} target="_blank" rel="noreferrer">
                  {credit.author}
                </a>
                ,{' '}
                <a href={credit.licenseUrl} target="_blank" rel="noreferrer license">
                  {credit.license}
                </a>
              </figcaption>
            )}
          </figure>
          <div className="edu__body">
            <p className="label">Образование</p>
            <h4>{education.place}</h4>
            <p className="muted">
              {education.city} · {education.graduation}
            </p>
            <p className="edu__qual">{education.qualification}</p>
            <p className="muted">{education.specialty}</p>
          </div>
        </article>

        <article className="card lang">
          <p className="label">Языки</p>
          {languages.map((lang) => (
            <div key={lang.name}>
              <h4>
                {lang.name} — <span className="lang__level">{lang.level}</span>
                {lang.levelName && (
                  <>
                    {' '}
                    <span className="lang__name" lang="en">
                      ({lang.levelName})
                    </span>
                  </>
                )}
              </h4>
              <p className="muted">{lang.note}</p>
            </div>
          ))}
        </article>
      </div>
    </>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip" href="#about">
        Перейти к содержимому
      </a>
      <Header />
      <main>
        <Hero />

        <Section id="about" title="Обо мне">
          <div className="about">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Опыт и образование">
          <Experience />
        </Section>

        <Section id="skills" title="Навыки">
          <h3 className="subhead">Языки программирования</h3>
          <SkillCards items={stack} />

          <h3 className="subhead">Инструменты и практические навыки</h3>
          <SkillCards items={skills} />

          <h3 className="subhead">Профессиональные качества</h3>
          <ul className="chips qualities">
            {qualities.map((q) => (
              <li key={q} className="chip">
                {q}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Проекты">
          <Projects />
        </Section>

        <Section id="work" title="Сотрудничество">
          <div className="offers">
            {offers.map((o) => (
              <div key={o.title} className="card offer">
                <h3>{o.title}</h3>
                <p className="muted">{o.text}</p>
                <div className="offer__links">
                  {o.links.map((l) => (
                    <a
                      key={l.href}
                      className="link-arrow"
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      hrefLang={l.lang}
                      lang={l.lang}
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contacts" title="Контакты">
          <p className="muted contacts__lead">{profile.location}. Быстрее всего отвечаю в Telegram.</p>
          <div className="contacts">
            <a className="card contact" href={profile.telegram} target="_blank" rel="noreferrer">
              <TelegramIcon />
              <span>
                <span className="contact__label">Telegram</span>
                {profile.telegramHandle}
              </span>
            </a>
            <a className="card contact" href={profile.phoneHref}>
              <PhoneIcon />
              <span>
                <span className="contact__label">Телефон</span>
                <span className="contact__nowrap">{profile.phone}</span>
              </span>
            </a>
            <a className="card contact" href={`mailto:${profile.email}`}>
              <MailIcon />
              <span>
                <span className="contact__label">Почта</span>
                {profile.email}
              </span>
            </a>
            <a className="card contact" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon />
              <span>
                <span className="contact__label">GitHub</span>
                {profile.githubHandle}
              </span>
            </a>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container">
          © {year} {profile.name}
        </div>
      </footer>
    </>
  );
}
