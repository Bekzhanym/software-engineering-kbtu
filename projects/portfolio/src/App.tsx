import { useCallback, useEffect, useMemo, useState } from 'react';
import photoSmall from './assets/photo-480.webp';
import photo from './assets/photo.webp';
import { ContactForm } from './components/ContactForm';
import { Header } from './components/Header';
import { GitHubIcon } from './components/GitHubIcon';
import { CONTACT_EMAIL, GITHUB_URL, PROJECT_STACK, SKILLS, type ProjectId, type SkillGroupId } from './data';
import { applyLang, detectLang, DICTS, I18nContext, saveLang, type Lang } from './i18n';

const YEAR = new Date().getFullYear();

export default function App() {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const t = DICTS[lang];

  useEffect(() => applyLang(lang), [lang]);

  const setLang = useCallback((l: Lang) => {
    saveLang(l);
    setLangState(l);
  }, []);
  const ctx = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);

  const projectIds = Object.keys(PROJECT_STACK) as ProjectId[];
  const skillIds = Object.keys(SKILLS) as SkillGroupId[];

  return (
    <I18nContext.Provider value={ctx}>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Header />

      <main id="main" tabIndex={-1}>
        {/* Hero */}
        <section id="top" className="hero container" aria-labelledby="hero-title">
          <div className="hero__text">
            <p className="eyebrow">{t.hero.role}</p>
            <h1 id="hero-title">{t.hero.name}</h1>
            <p className="hero__lead">{t.hero.lead}</p>
            <p className="hero__location">{t.hero.location}</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#contact">
                {t.hero.ctaContact}
              </a>
              <a className="btn btn--ghost" href="#projects">
                {t.hero.ctaProjects}
              </a>
            </div>
          </div>
          <figure className="hero__photo">
            <img
              src={photo}
              srcSet={`${photoSmall} 480w, ${photo} 960w`}
              sizes="(max-width: 820px) min(420px, 100vw - 60px), 450px"
              alt={t.hero.photoAlt}
              width={960}
              height={1200}
              fetchPriority="high"
            />
          </figure>
        </section>

        {/* About */}
        <section id="about" className="section container" aria-labelledby="about-title">
          <h2 id="about-title" className="section__title">
            {t.about.title}
          </h2>
          <div className="about">
            <div className="about__text">
              {t.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="stats">
              {t.about.stats.map((s, i) => (
                <div key={i} className="stat">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section container" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section__title">
            {t.experience.title}
          </h2>
          <ol className="timeline">
            {t.experience.items.map((job, i) => (
              <li key={i} className="job">
                <p className="job__period">{job.period}</p>
                <div>
                  <h3 className="job__role">
                    {job.role} <span className="job__company">· {job.company}</span>
                  </h3>
                  {job.points.length > 0 && (
                    <ul className="job__points">
                      {job.points.map((p, j) => (
                        <li key={j}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="section container" aria-labelledby="projects-title">
          <h2 id="projects-title" className="section__title">
            {t.projects.title}
          </h2>
          <ul className="projects">
            {projectIds.map((id) => {
              const p = t.projects.items[id];
              return (
                <li key={id} className="card">
                  <p className="card__tag">{p.tag}</p>
                  <h3 className="card__title">{p.name}</h3>
                  <p className="card__text">{p.text}</p>
                  <ul className="chips">
                    {PROJECT_STACK[id].map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Skills */}
        <section id="skills" className="section container" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section__title">
            {t.skills.title}
          </h2>
          <div className="skills">
            {skillIds.map((id) => (
              <div key={id} className="skill-group">
                <h3>{t.skills.groups[id]}</h3>
                <ul className="chips">
                  {SKILLS[id].map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section container" aria-labelledby="education-title">
          <h2 id="education-title" className="section__title">
            {t.education.title}
          </h2>
          <div className="edu">
            <div className="edu__main">
              <div className="edu__item">
                <p className="job__period">{t.education.period}</p>
                <h3 className="edu__uni">{t.education.university}</h3>
                <p className="edu__note">{t.education.degree}</p>
              </div>
              <div className="edu__item">
                <p className="job__period">{t.education.schoolTitle}</p>
                <h3 className="edu__uni">{t.education.school}</h3>
                <p className="edu__note">{t.education.schoolPlace}</p>
              </div>
              <div className="edu__item">
                <h3 className="edu__sub">{t.education.achievementsTitle}</h3>
                <ul className="achievements">
                  {t.education.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="edu__sub">{t.education.languagesTitle}</h3>
              <ul className="langs">
                {t.education.languages.map((l) => (
                  <li key={l.name}>
                    <span>{l.name}</span>
                    <span className="langs__level">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Interests & activities */}
        <section id="interests" className="section container" aria-labelledby="interests-title">
          <h2 id="interests-title" className="section__title">
            {t.interests.title}
          </h2>
          <ul className="interests">
            {t.interests.items.map((item, i) => (
              <li key={i} className="card">
                <p className="card__tag">{item.label}</p>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__text">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="section container" aria-labelledby="contact-title">
          <h2 id="contact-title" className="section__title">
            {t.contact.title}
          </h2>
          <div className="contact">
            <div>
              <p className="contact__text">{t.contact.text}</p>
              <a className="contact__email" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <ul className="socials">
                <li>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {YEAR} {t.footer.rights}
          </p>
          <a href="#top">{t.footer.top} ↑</a>
        </div>
      </footer>
    </I18nContext.Provider>
  );
}
