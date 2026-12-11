import React, { useState } from 'react';
import { House, Signpost, BookOpen, Timer, Check, Lock, Star, Play, Download } from 'lucide-react';
import './landing.css';
import { TesterFeedbackForm } from './TesterFeedbackForm';
import { APK_DOWNLOAD_URL } from '../../data/gameData';
import { trackApkDownloadClick, trackPlayGameClick } from '../../utils/analytics';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '../../i18n/translations';
import { landingTexts } from '../../i18n/landingTexts';
import logoNour from '../../assets/images/logo_nour_quiz_adab.png';
import decorJour from '../../assets/decors/chemin-mosquee.webp';
import decorSoir from '../../assets/decors/terrasse-croissant.webp';
import decorLecture from '../../assets/decors/salle-lecture.webp';
import homeFr from '../../assets/landing/home-fr.webp';
import homeAr from '../../assets/landing/home-ar.webp';
import homeEn from '../../assets/landing/home-en.webp';
import mpFr from '../../assets/landing/mp-fr.webp';
import mpAr from '../../assets/landing/mp-ar.webp';
import mpEn from '../../assets/landing/mp-en.webp';
import questionFr from '../../assets/landing/question-fr.webp';
import questionAr from '../../assets/landing/question-ar.webp';
import questionEn from '../../assets/landing/question-en.webp';

const APP_STORE_URL = 'https://apps.apple.com/app/id6839761923';

const SHOTS: Record<Language, { home: string; mp: string; question: string }> = {
  fr: { home: homeFr, mp: mpFr, question: questionFr },
  ar: { home: homeAr, mp: mpAr, question: questionAr },
  en: { home: homeEn, mp: mpEn, question: questionEn }
};

const LANGS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'عربي' },
  { code: 'en', label: 'EN' }
];

const MODE_STYLES = ['lp-m-gold', 'lp-m-green', 'lp-m-purple', 'lp-m-blue'];
const MODE_ICONS = [House, Signpost, BookOpen, Timer];
const THEME_COLORS = ['#f5a623', '#4caf50', '#22a6dd', '#8b5ce0', '#ef8f12', '#2c7a36', '#0e8cc4', '#7746cf', '#c9790a'];
const TRUST = [
  { Icon: Check, bg: '#4caf50' },
  { Icon: Lock, bg: '#22a6dd' },
  { Icon: BookOpen, bg: '#f5a623' },
  { Icon: Star, bg: '#8b5ce0' }
];

interface LandingPageProps {
  onLaunchGame: () => void;
}

const StoreButtons: React.FC<{ where: string; play: string; onPlay: () => void }> = ({ where, play, onPlay }) => {
  const { language } = useLanguage();
  const t = landingTexts[language] || landingTexts.fr;
  return (
    <div className="lp-ctas">
      <button
        type="button"
        className="lp-btn"
        onClick={() => {
          trackPlayGameClick(`${where}_play`);
          onPlay();
        }}
      >
        <Play fill="currentColor" />
        {play}
      </button>
      <a className="lp-btn lp-btn-teal" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
        <span className="lp-two">
          <small>{t.hero.appStoreSmall}</small>
          {t.hero.appStore}
        </span>
      </a>
      <a
        className="lp-btn lp-btn-ghost"
        href={APK_DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackApkDownloadClick(where)}
      >
        <Download />
        <span className="lp-two">
          <small>{t.hero.androidSmall}</small>
          {t.hero.android}
        </span>
      </a>
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchGame }) => {
  const { language, setLanguage } = useLanguage();
  const [showFeedback, setShowFeedback] = useState(false);
  const t = landingTexts[language] || landingTexts.fr;
  const shots = SHOTS[language] || SHOTS.fr;

  return (
    <div id="landing-page-root" className="lp">
      <nav className="lp-nav" aria-label="NOUR">
        <div className="lp-wrap">
          <a className="lp-brand" href="#top">
            <img src={logoNour} alt="" width={44} height={44} />
            <span>NOUR</span>
          </a>
          <div className="lp-links">
            <a href="#comment-jouer">{t.nav.how}</a>
            <a href="#themes">{t.nav.themes}</a>
            <a href="#parents">{t.nav.parents}</a>
            <a href="#faq">{t.nav.faq}</a>
          </div>
          <div className="lp-lang" role="group" aria-label="Langue / اللغة / Language">
            {LANGS.map((l) => (
              <button key={l.code} type="button" aria-pressed={language === l.code} onClick={() => setLanguage(l.code)}>
                {l.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="lp-btn"
            onClick={() => {
              trackPlayGameClick('navbar_play');
              onLaunchGame();
            }}
          >
            {t.nav.play}
          </button>
        </div>
      </nav>

      <main>
        {/* En-tête */}
        <header id="top" className="lp-hero">
          <div className="lp-hero-bg" style={{ backgroundImage: `url(${decorJour})` }} />
          <div className="lp-wrap">
            <div>
              <span className="lp-tag">{t.hero.tag}</span>
              <h1>
                {t.hero.titleA}
                <span>{t.hero.titleB}</span>
              </h1>
              <p className="lp-lead">{t.hero.lead}</p>
              <StoreButtons where="hero" play={t.hero.play} onPlay={onLaunchGame} />
              <ul className="lp-facts">
                {t.hero.facts.map((f) => (
                  <li key={f} dir="auto">{f}</li>
                ))}
              </ul>
            </div>
            <div className="lp-phone lp-tilt-r">
              <img src={shots.home} alt={t.hero.shotAlt} width={600} height={1300} />
            </div>
          </div>
        </header>

        {/* Quatre façons de jouer */}
        <section id="comment-jouer" className="lp-block">
          <div className="lp-wrap">
            <div className="lp-head">
              <h2>{t.modes.title}</h2>
              <p className="lp-lead">{t.modes.lead}</p>
            </div>
            <div className="lp-modes">
              {t.modes.items.map((m, i) => {
                const Icon = MODE_ICONS[i];
                return (
                  <div key={m.title} className={`lp-mode ${MODE_STYLES[i]}`}>
                    <div className="lp-ico">
                      <Icon strokeWidth={2.2} />
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* En famille */}
        <section className="lp-block lp-family">
          <div className="lp-family-bg" style={{ backgroundImage: `url(${decorSoir})` }} />
          <div className="lp-wrap">
            <div className="lp-phone sm lp-tilt-l">
              <img src={shots.mp} alt={t.family.shotAlt} width={600} height={1300} loading="lazy" />
            </div>
            <div>
              <h2>{t.family.title}</h2>
              <p className="lp-lead">{t.family.lead}</p>
              <div className="lp-steps">
                {t.family.steps.map((s, i) => (
                  <div key={s.title} className="lp-step">
                    <span className="lp-num">{i + 1}</span>
                    <div>
                      <b>{s.title}</b>
                      <span>{s.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Thèmes */}
        <section id="themes" className="lp-block">
          <div className="lp-wrap lp-themes">
            <div>
              <div className="lp-big" dir="ltr" style={{ textAlign: 'start' }}>{t.themes.big}</div>
              <h2 style={{ marginTop: 6 }}>{t.themes.title}</h2>
              <p className="lp-lead" style={{ marginTop: 12 }}>{t.themes.lead}</p>
              <ul className="lp-chips">
                {t.themes.list.map((name, i) => (
                  <li key={name} className="lp-chip">
                    <i style={{ background: THEME_COLORS[i] }} />
                    {name}
                  </li>
                ))}
              </ul>
              <p className="lp-source">
                <b>{t.themes.sourceBold}</b>
                {t.themes.source}
              </p>
            </div>
            <div className="lp-phone">
              <img src={shots.question} alt={t.themes.shotAlt} width={600} height={1300} loading="lazy" />
            </div>
          </div>
        </section>

        {/* Parents */}
        <section id="parents" className="lp-block lp-parents">
          <div className="lp-wrap">
            <div className="lp-head lp-center">
              <h2>{t.parents.title}</h2>
              <p className="lp-lead">{t.parents.lead}</p>
            </div>
            <div className="lp-trust">
              {t.parents.items.map((it, i) => {
                const { Icon, bg } = TRUST[i];
                return (
                  <div key={it.title} className="lp-t">
                    <div className="lp-dot" style={{ background: bg }}>
                      <Icon color="#fff" strokeWidth={2.6} />
                    </div>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                  </div>
                );
              })}
            </div>
            <h2 id="faq" className="lp-faq-title">{t.parents.faqTitle}</h2>
            <div className="lp-faq">
              {t.parents.faq.map((f) => (
                <div key={f.q} className="lp-q">
                  <b>{f.q}</b>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dernier appel */}
        <section className="lp-final">
          <div className="lp-final-bg" style={{ backgroundImage: `url(${decorLecture})` }} />
          <div className="lp-wrap">
            <h2>{t.final.title}</h2>
            <p className="lp-lead" style={{ marginTop: 10 }}>{t.final.lead}</p>
            <StoreButtons where="pre_footer" play={t.final.play} onPlay={onLaunchGame} />
          </div>
        </section>

        {showFeedback && (
          <section id="tester-questionnaire" className="lp-feedback">
            <div className="lp-wrap">
              <div className="lp-feedback-box">
                <TesterFeedbackForm onBackToGame={onLaunchGame} />
              </div>
            </div>
          </section>
        )}
      </main>

      <div className="lp-footer" role="contentinfo">
        <div className="lp-wrap">
          <a className="lp-brand" href="#top">
            <img src={logoNour} alt="" width={40} height={40} />
            <span>NOUR</span>
          </a>
          <span>{t.footer.tagline}</span>
          <a href="/privacy.html">{t.footer.privacy}</a>
          <button type="button" onClick={() => setShowFeedback((v) => !v)} aria-expanded={showFeedback}>
            {t.footer.testers}
          </button>
          <span className="lp-end" dir="ltr">{t.footer.rights}</span>
        </div>
      </div>
    </div>
  );
};
