
import { useEffect, useState } from 'react'
import {
  getLearningPrograms,
  type LearningProgram,
} from '../lib/learningProgram'

type DashboardProps = {
  user: string
  onNavigate: (page: string) => void
}

type ProgramTotals = {
  levels: number
  modules: number
  topics: number
}

const learningAreas = [
  {
    id: 'grammar',
    number: '01',
    title: 'Грамматика',
    subtitle: 'THE STRUCTURE OF LANGUAGE',
    description: 'Грамматические правила, времена и языковые конструкции.',
    symbol: 'Aa',
  },
  {
    id: 'vocabulary',
    number: '02',
    title: 'Словарь',
    subtitle: 'WORDS & EXPRESSIONS',
    description: 'Новые слова, выражения и примеры употребления.',
    symbol: 'Ab',
  },
  {
    id: 'practice',
    number: '03',
    title: 'Практика',
    subtitle: 'LEARN BY DOING',
    description: 'Упражнения для развития языковых навыков.',
    symbol: '↗',
  },
  {
    id: 'progress',
    number: '04',
    title: 'Аналитика',
    subtitle: 'YOUR DEVELOPMENT',
    description: 'Результаты обучения и динамика развития навыков.',
    symbol: '✳',
  },
]

const styles = `
.dk-dashboard {
  --ink: #39291f;
  --deep: #302219;
  --muted: #8c7868;
  --muted-light: #ad9987;
  --line: #dfd0bd;
  --paper: #f6f0e6;
  --cream: #eee4d5;
  --cream-dark: #e6d7c3;
  --latte: #c5a487;
  --caramel: #a87951;
  --white: #fbf8f2;

  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0 clamp(18px, 5vw, 76px) 20px;
  overflow: hidden;
  color: var(--ink);
  background:
    radial-gradient(ellipse at 85% 15%, rgba(197,164,135,.13), transparent 32%),
    radial-gradient(ellipse at 10% 55%, rgba(197,164,135,.08), transparent 30%),
    var(--paper);
  font-family: inherit;
  animation: dk-appear .6s ease both;
}

.dk-dashboard *,
.dk-dashboard *::before,
.dk-dashboard *::after {
  box-sizing: border-box;
}

@keyframes dk-appear {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes dk-rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

/* HEADER */

.dk-header {
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 74px;
  gap: 24px;
  border-bottom: 1px solid var(--line);
}

.dk-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  flex-shrink: 0;
}

.dk-brand-symbol {
  width: 38px;
  height: 38px;
  color: var(--deep);
}

.dk-brand-name {
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2.5px;
}

.dk-brand-subtitle {
  margin-top: 2px;
  color: var(--muted);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 2px;
}

.dk-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(15px, 2.5vw, 34px);
}

.dk-nav button {
  position: relative;
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .8px;
  cursor: pointer;
  transition: color .2s ease;
}

.dk-nav button::after {
  position: absolute;
  right: 0;
  bottom: 1px;
  left: 0;
  height: 1px;
  background: var(--caramel);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .2s ease;
}

.dk-nav button:hover {
  color: var(--deep);
}

.dk-nav button:hover::after {
  transform: scaleX(1);
}

.dk-user {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.dk-user-avatar {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid var(--latte);
  border-radius: 50%;
  background: var(--cream);
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 14px;
  font-style: italic;
}

.dk-user-name {
  max-width: 120px;
  overflow: hidden;
  color: var(--ink);
  font-size: 10px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* COMMON */

.dk-eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--caramel);
  font-size: 8px;
  font-weight: 750;
  letter-spacing: 2px;
  line-height: 1.6;
}

.dk-eyebrow::before {
  width: 17px;
  height: 1px;
  background: var(--caramel);
  content: '';
}

.dk-section {
  position: relative;
  margin-top: 38px;
}

.dk-section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 17px;
}

.dk-section-heading h2 {
  margin: 7px 0 0;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: clamp(25px, 2.8vw, 35px);
  font-weight: 400;
  letter-spacing: -1px;
}

.dk-section-heading h2 em {
  color: var(--caramel);
  font-weight: 400;
}

.dk-section-heading p {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 10px;
  line-height: 1.7;
}

.dk-section-note {
  padding-bottom: 5px;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.5px;
  white-space: nowrap;
}

/* HERO */

.dk-hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  min-height: 310px;
  align-items: center;
  padding: 27px 0 23px;
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}

.dk-hero-copy {
  position: relative;
  z-index: 2;
  padding: 12px 0;
  animation: dk-rise .6s .08s both;
}

.dk-hero h1 {
  margin: 17px 0 13px;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: clamp(45px, 5.6vw, 72px);
  font-weight: 400;
  letter-spacing: -3.5px;
  line-height: .94;
}

.dk-hero h1 em {
  display: inline-block;
  color: var(--caramel);
  font-size: 1.1em;
  font-weight: 400;
  letter-spacing: -4px;
}

.dk-hero-description {
  max-width: 410px;
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.8;
}

.dk-primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  min-height: 41px;
  margin-top: 17px;
  padding: 0 16px;
  border: 1px solid var(--deep);
  background: var(--deep);
  color: var(--white);
  font: inherit;
  font-size: 9px;
  font-weight: 650;
  cursor: pointer;
  transition: .2s ease;
}

.dk-primary-button span {
  font-size: 16px;
}

.dk-primary-button:hover {
  border-color: var(--caramel);
  background: var(--caramel);
  transform: translateY(-2px);
}

.dk-hero-footnote {
  margin-top: 15px;
  color: var(--muted-light);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 1.7px;
}

/* ARCHITECTURE */

.dk-architecture {
  position: relative;
  display: flex;
  min-height: 265px;
  align-items: center;
  justify-content: center;
  animation: dk-rise .7s .15s both;
}

.dk-architecture::before {
  position: absolute;
  width: 245px;
  height: 245px;
  border: 1px solid rgba(168,121,81,.24);
  border-radius: 50%;
  content: '';
}

.dk-architecture::after {
  position: absolute;
  width: 205px;
  height: 205px;
  border: 1px dashed rgba(168,121,81,.27);
  border-radius: 50%;
  content: '';
}

.dk-building {
  position: relative;
  z-index: 1;
  width: min(100%, 340px);
  max-height: 270px;
  overflow: visible;
  filter: drop-shadow(0 10px 12px rgba(57,41,31,.07));
}

.dk-architecture-caption {
  position: absolute;
  right: 0;
  bottom: 3px;
  z-index: 2;
  color: var(--muted);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.dk-architecture-caption em {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 13px;
  font-weight: 400;
}

/* CURRICULUM */

.dk-program-counter {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

.dk-program-counter strong {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 29px;
  font-weight: 400;
}

.dk-program {
  margin-top: 15px;
  border: 1px solid var(--line);
}

.dk-program-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 13px 19px;
  background: rgba(238,228,213,.55);
}

.dk-program-title h3 {
  margin: 4px 0 0;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 400;
  font-style: italic;
}

.dk-program-title p {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 9px;
  line-height: 1.6;
}

.dk-program-arrow {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 23px;
}

.dk-level-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
  border-top: 1px solid var(--line);
}

.dk-level-card {
  display: flex;
  min-width: 0;
  min-height: 145px;
  flex-direction: column;
  padding: 15px 18px;
  border: 0;
  background: var(--paper);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  transition: background .2s ease;
  animation: dk-rise .4s both;
}

.dk-level-card:hover {
  background: var(--white);
}

.dk-level-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--muted);
  font-size: 8px;
  letter-spacing: 1.4px;
}

.dk-level-top span:last-child {
  color: var(--caramel);
  font-size: 16px;
}

.dk-level-main {
  margin: 12px 0;
}

.dk-level-cefr {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 26px;
  font-style: italic;
}

.dk-level-main h4 {
  margin: 3px 0 0;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 14px;
  font-weight: 400;
}

.dk-level-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto;
  color: var(--muted);
  font-size: 8px;
}

.dk-level-line {
  height: 1px;
  margin-top: 10px;
  background: var(--line);
  transition: background .2s ease;
}

.dk-level-card:hover .dk-level-line {
  background: var(--caramel);
}

.dk-secondary-button {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  min-height: 38px;
  margin-top: 12px;
  padding: 0 14px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 9px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s ease;
}

.dk-secondary-button:hover {
  border-color: var(--caramel);
  background: var(--cream);
}

.dk-secondary-button span {
  color: var(--caramel);
  font-size: 15px;
}

/* STATS */

.dk-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid var(--line);
}

.dk-stat {
  min-width: 0;
  min-height: 125px;
  padding: 16px 19px;
  border-right: 1px solid var(--line);
  animation: dk-rise .4s both;
  transition: background .2s ease;
}

.dk-stat:last-child {
  border-right: 0;
}

.dk-stat:hover {
  background: rgba(255,255,255,.4);
}

.dk-stat-top {
  display: flex;
  justify-content: space-between;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.4px;
}

.dk-stat-decoration {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 15px;
}

.dk-stat-value {
  min-height: 43px;
  margin-top: 5px;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 36px;
  font-weight: 400;
  letter-spacing: -1.5px;
}

.dk-stat h3 {
  margin: 0;
  color: var(--ink);
  font-size: 9px;
  font-weight: 700;
}

.dk-stat p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 8px;
}

.dk-skeleton {
  display: block;
  width: 38px;
  height: 27px;
  margin-top: 6px;
  background: var(--cream-dark);
  animation: dk-float 1.5s infinite;
}

/* LEARNING AREAS */

.dk-areas-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line);
  background: var(--line);
}

.dk-area-card {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 190px;
  flex-direction: column;
  justify-content: space-between;
  padding: 17px;
  border: 0;
  background: var(--paper);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition: background .2s ease;
  animation: dk-rise .4s both;
}

.dk-area-card:hover {
  background: var(--white);
}

.dk-area-card::after {
  position: absolute;
  right: -30px;
  bottom: -60px;
  width: 125px;
  height: 125px;
  border: 1px solid rgba(168,121,81,.15);
  border-radius: 50%;
  content: '';
  transition: transform .4s ease;
}

.dk-area-card:hover::after {
  transform: scale(1.25);
}

.dk-area-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.dk-area-symbol {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 25px;
  font-style: italic;
}

.dk-area-bottom {
  position: relative;
  z-index: 1;
}

.dk-area-subtitle {
  color: var(--caramel);
  font-size: 6px;
  font-weight: 750;
  letter-spacing: 1.2px;
}

.dk-area-bottom h3 {
  margin: 7px 0;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 22px;
  font-weight: 400;
  font-style: italic;
}

.dk-area-bottom p {
  max-width: 220px;
  margin: 0;
  color: var(--muted);
  font-size: 9px;
  line-height: 1.7;
}

.dk-area-arrow {
  position: absolute;
  right: 15px;
  bottom: 15px;
  z-index: 2;
  color: var(--caramel);
  font-size: 15px;
  transition: transform .2s ease;
}

.dk-area-card:hover .dk-area-arrow {
  transform: translate(3px, -3px);
}

/* QUOTE */

.dk-quote {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 20px;
  margin-top: 38px;
  padding: 27px clamp(22px, 4vw, 48px);
  overflow: hidden;
  background: var(--deep);
  color: var(--paper);
}

.dk-quote::before {
  position: absolute;
  top: -120px;
  right: 100px;
  width: 280px;
  height: 280px;
  border: 1px solid rgba(197,164,135,.2);
  border-radius: 50%;
  content: '';
}

.dk-quote-copy {
  position: relative;
  z-index: 1;
}

.dk-quote .dk-eyebrow {
  color: var(--latte);
}

.dk-quote h2 {
  margin: 9px 0 6px;
  color: var(--paper);
  font-family: Georgia, serif;
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 400;
  font-style: italic;
  letter-spacing: -1px;
}

.dk-quote p {
  margin: 0;
  color: #c4b09c;
  font-size: 9px;
  line-height: 1.7;
}

.dk-quote-mark {
  position: relative;
  z-index: 1;
  color: var(--latte);
  font-family: Georgia, serif;
  font-size: 70px;
  font-style: italic;
  line-height: 1;
}

/* STATES */

.dk-message,
.dk-empty-state {
  padding: 18px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 10px;
  line-height: 1.7;
}

.dk-message-error {
  color: #87523c;
  background: rgba(215,184,167,.15);
}

.dk-loading-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 9px;
  border-radius: 50%;
  background: var(--caramel);
  animation: dk-float 1s infinite;
}

.dk-empty-state {
  padding: 27px 18px;
  text-align: center;
}

.dk-empty-state > span {
  color: var(--caramel);
  font-family: Georgia, serif;
  font-size: 29px;
}

.dk-empty-state h3 {
  margin: 8px 0 5px;
  color: var(--deep);
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 400;
  font-style: italic;
}

.dk-empty-state p {
  margin: 0;
}

/* FOOTER */

.dk-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 27px;
  padding: 14px 0 3px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .dk-header {
    flex-wrap: wrap;
    padding: 12px 0;
  }

  .dk-nav {
    order: 3;
    width: 100%;
    justify-content: flex-start;
    overflow-x: auto;
  }

  .dk-hero {
    grid-template-columns: 1fr .8fr;
  }

  .dk-areas-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 650px) {
  .dk-dashboard {
    padding: 0 16px 18px;
  }

  .dk-header {
    min-height: 68px;
    gap: 10px;
  }

  .dk-brand-symbol {
    width: 34px;
    height: 34px;
  }

  .dk-brand-name {
    font-size: 16px;
  }

  .dk-user-name {
    display: none;
  }

  .dk-nav {
    gap: 22px;
  }

  .dk-nav button {
    font-size: 8px;
    white-space: nowrap;
  }

  .dk-hero {
    grid-template-columns: 1fr;
    padding: 30px 0 17px;
  }

  .dk-hero h1 {
    font-size: clamp(47px, 12vw, 65px);
    letter-spacing: -3px;
  }

  .dk-hero-description {
    font-size: 10px;
  }

  .dk-architecture {
    min-height: 210px;
  }

  .dk-architecture::before {
    width: 205px;
    height: 205px;
  }

  .dk-architecture::after {
    width: 170px;
    height: 170px;
  }

  .dk-building {
    max-height: 215px;
  }

  .dk-section {
    margin-top: 31px;
  }

  .dk-section-heading {
    align-items: flex-start;
  }

  .dk-section-heading h2 {
    font-size: 27px;
  }

  .dk-section-note {
    display: none;
  }

  .dk-level-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dk-level-card {
    min-height: 135px;
    padding: 13px;
  }

  .dk-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dk-stat {
    min-height: 112px;
    padding: 13px;
    border-bottom: 1px solid var(--line);
  }

  .dk-stat:nth-child(2) {
    border-right: 0;
  }

  .dk-stat:nth-child(3),
  .dk-stat:nth-child(4) {
    border-bottom: 0;
  }

  .dk-stat-value {
    font-size: 32px;
  }

  .dk-area-card {
    min-height: 175px;
    padding: 14px;
  }

  .dk-area-bottom h3 {
    font-size: 20px;
  }

  .dk-area-bottom p {
    font-size: 8px;
  }

  .dk-quote {
    margin-top: 30px;
    padding: 23px 18px;
  }

  .dk-quote-mark {
    font-size: 48px;
  }

  .dk-footer {
    flex-wrap: wrap;
    line-height: 1.8;
  }
}

@media (max-width: 390px) {
  .dk-level-grid,
  .dk-areas-grid {
    grid-template-columns: 1fr;
  }

  .dk-area-card {
    min-height: 155px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dk-dashboard *,
  .dk-dashboard *::before,
  .dk-dashboard *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
`

function DenkraumLogo() {
  return (
    <svg
      className="dk-brand-symbol"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 42V22C7 11.5 14.5 4 24 4C33.5 4 41 11.5 41 22V42"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13 42V23C13 15.5 17.5 10 24 10C30.5 10 35 15.5 35 23V42"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M7 42H41M17 42V28C17 24 20 21 24 21C28 21 31 24 31 28V42"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M24 21V42" stroke="#A87951" strokeWidth="1.5" />
      <path
        d="M17 42C19 39 21.5 38 24 38C26.5 38 29 39 31 42"
        stroke="#A87951"
        strokeWidth="1"
      />
    </svg>
  )
}

function ArchitectureIllustration() {
  return (
    <svg
      className="dk-building"
      viewBox="0 0 400 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Архитектурная иллюстрация европейского здания"
    >
      <g stroke="#9B795C" strokeWidth="1.4">
        <path d="M65 275H350" />
        <path d="M85 263H335" />
        <path d="M105 263V172H315V263" />
        <path d="M95 172H325L210 119L95 172Z" />
        <path d="M110 162L210 130L310 162" />
        <path d="M120 263V180M160 263V180M200 263V180" />
        <path d="M240 263V180M280 263V180M300 263V180" />
        <path d="M112 180H308M112 188H308" />
        <path d="M100 263H320M90 275H330" />
        <path d="M190 263V224C190 212 199 203 210 203C221 203 230 212 230 224V263" />
        <path d="M195 263V225C195 216 201 210 210 210C219 210 225 216 225 225V263" />
        <path d="M200 119V99H220V119" />
        <path d="M194 99H226L210 83L194 99Z" />
        <path d="M210 83V73M205 73H215" />
        <path d="M75 275V263M345 275V263" />
        <path d="M85 263V245H95V263M325 263V245H335V263" />
      </g>
      <g stroke="#C5A487" strokeWidth="1" opacity=".8">
        <path d="M55 285H355" />
        <path d="M135 155L210 116L285 155" />
        <path d="M145 150V135H155V150M265 150V135H275V150" />
        <path d="M185 119V109H235V119" />
        <path d="M180 285V293H240V285" />
        <path d="M190 293V300M210 293V300M230 293V300" />
        <path d="M60 300H360" />
      </g>
      <g fill="#A87951" opacity=".7">
        <circle cx="210" cy="61" r="2" />
        <circle cx="75" cy="172" r="2" />
        <circle cx="345" cy="172" r="2" />
      </g>
      <g stroke="#C5A487" strokeWidth="1" opacity=".7">
        <path d="M210 48V56M206 52H214" />
        <path d="M48 210H65M56 202V218" />
        <path d="M345 210H362M353 202V218" />
      </g>
    </svg>
  )
}

export default function Dashboard({ user, onNavigate }: DashboardProps) {
  const [programs, setPrograms] = useState<LearningProgram[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const username =
    user.split('@')[0].replace(/[._-]+/g, ' ').trim() || 'ученик'

  useEffect(() => {
    let isMounted = true

    async function loadPrograms() {
      try {
        setLoading(true)
        setError(null)

        const data = await getLearningPrograms()

        if (isMounted) {
          setPrograms(data)
        }
      } catch (err) {
        console.error('Ошибка загрузки учебной программы:', err)

        if (isMounted) {
          setError(
            'Не удалось загрузить учебную программу. Попробуй обновить страницу.',
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void loadPrograms()

    return () => {
      isMounted = false
    }
  }, [])

  const totals = programs.reduce<ProgramTotals>(
    (result, program) => {
      const levels = program.learning_levels ?? []

      result.levels += levels.length

      for (const level of levels) {
        const modules = level.learning_modules ?? []
        result.modules += modules.length

        for (const module of modules) {
          result.topics += module.learning_topics?.length ?? 0
        }
      }

      return result
    },
    { levels: 0, modules: 0, topics: 0 },
  )

  const stats = [
    {
      label: 'Учебные программы',
      value: programs.length,
      description: 'Доступно для изучения',
    },
    {
      label: 'Уровни CEFR',
      value: totals.levels,
      description: 'От A1 до C2',
    },
    {
      label: 'Учебные модули',
      value: totals.modules,
      description: 'Структура программы',
    },
    {
      label: 'Темы',
      value: totals.topics,
      description: 'Материалы обучения',
    },
  ]

  return (
    <>
      <style>{styles}</style>

      <main className="dk-dashboard">
        <header className="dk-header">
          <div className="dk-brand">
            <DenkraumLogo />
            <div>
              <div className="dk-brand-name">DENKRAUM</div>
              <div className="dk-brand-subtitle">LANGUAGE ATELIER</div>
            </div>
          </div>

          <nav className="dk-nav" aria-label="Главная навигация">
            <button onClick={() => onNavigate('grammar')}>ОБУЧЕНИЕ</button>
            <button onClick={() => onNavigate('vocabulary')}>СЛОВАРЬ</button>
            <button onClick={() => onNavigate('practice')}>ПРАКТИКА</button>
            <button onClick={() => onNavigate('progress')}>ПРОГРЕСС</button>
          </nav>

          <div className="dk-user">
            <div className="dk-user-avatar">
              {username.charAt(0).toUpperCase()}
            </div>
            <span className="dk-user-name">{username}</span>
          </div>
        </header>

        {/* WELCOME */}

        <section className="dk-hero">
          <div className="dk-hero-copy">
            <span className="dk-eyebrow">
              YOUR PERSONAL LANGUAGE ATELIER
            </span>

            <h1>
              Искусство
              <br />
              <em>понимать.</em>
            </h1>

            <p className="dk-hero-description">
              Добро пожаловать в DENKRAUM, {username}. Пространство,
              где изучение английского становится последовательным
              путешествием к новым знаниям, свободе общения и пониманию мира.
            </p>

            <button
              className="dk-primary-button"
              type="button"
              onClick={() => onNavigate('grammar')}
            >
              Открыть обучение
              <span>↗</span>
            </button>

            <div className="dk-hero-footnote">
              LANGUAGE · CULTURE · KNOWLEDGE
            </div>
          </div>

          <div className="dk-architecture">
            <ArchitectureIllustration />
            <div className="dk-architecture-caption">
              EUROPEAN SPIRIT · <em>Est. 2026</em>
            </div>
          </div>
        </section>

        {/* CURRICULUM */}

        <section className="dk-section">
          <div className="dk-section-heading">
            <div>
              <span className="dk-eyebrow">YOUR CURRICULUM</span>
              <h2>Путь к <em>мастерству.</em></h2>
              <p>
                Последовательная программа изучения английского языка.
              </p>
            </div>

            <div className="dk-program-counter">
              <strong>{loading ? '—' : programs.length}</strong>
              <span>ПРОГРАММ</span>
            </div>
          </div>

          {loading && (
            <div className="dk-message">
              <span className="dk-loading-dot" />
              Загружаем учебную программу...
            </div>
          )}

          {error && (
            <div className="dk-message dk-message-error" role="alert">
              {error}
            </div>
          )}

          {!loading && !error && programs.length === 0 && (
            <div className="dk-empty-state">
              <span>✳</span>
              <h3>Начало большого пути</h3>
              <p>Здесь появятся доступные программы и уровни CEFR.</p>
            </div>
          )}

          {!loading && !error && programs.map((program) => (
            <div className="dk-program" key={program.id}>
              <div className="dk-program-title">
                <div>
                  <span className="dk-eyebrow">LEARNING PROGRAM</span>
                  <h3>{program.title}</h3>
                  {program.description && <p>{program.description}</p>}
                </div>
                <span className="dk-program-arrow">↗</span>
              </div>

              {(program.learning_levels ?? []).length === 0 && (
                <div className="dk-message">
                  В этой программе пока нет доступных уровней.
                </div>
              )}

              <div className="dk-level-grid">
                {(program.learning_levels ?? []).map((level, index) => {
                  const modules = level.learning_modules ?? []

                  const topicCount = modules.reduce(
                    (count, module) =>
                      count + (module.learning_topics?.length ?? 0),
                    0,
                  )

                  return (
                    <button
                      type="button"
                      className="dk-level-card"
                      key={level.id}
                      onClick={() => onNavigate('grammar')}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="dk-level-top">
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <span>↗</span>
                      </div>

                      <div className="dk-level-main">
                        <span className="dk-level-cefr">
                          {level.cefr_level}
                        </span>
                        <h4>{level.title}</h4>
                      </div>

                      <div className="dk-level-footer">
                        <span>{modules.length} модулей</span>
                        <span>{topicCount} тем</span>
                      </div>

                      <div className="dk-level-line" />
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          {!loading && !error && programs.length > 0 && (
            <button
              className="dk-secondary-button"
              type="button"
              onClick={() => onNavigate('grammar')}
            >
              Открыть каталог обучения
              <span>↗</span>
            </button>
          )}
        </section>

        {/* STATISTICS */}

        <section className="dk-section">
          <div className="dk-section-heading">
            <div>
              <span className="dk-eyebrow">AT A GLANCE</span>
              <h2>Твоя образовательная <em>среда.</em></h2>
            </div>
            <span className="dk-section-note">DENKRAUM OVERVIEW</span>
          </div>

          <div className="dk-stats-grid">
            {stats.map((stat, index) => (
              <article
                className="dk-stat"
                key={stat.label}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="dk-stat-top">
                  <span>{`0${index + 1}`}</span>
                  <span className="dk-stat-decoration">✳</span>
                </div>

                <div className="dk-stat-value">
                  {loading ? <span className="dk-skeleton" /> : stat.value}
                </div>

                <h3>{stat.label}</h3>
                <p>{stat.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* LEARNING AREAS */}

        <section className="dk-section">
          <div className="dk-section-heading">
            <div>
              <span className="dk-eyebrow">EXPLORE DENKRAUM</span>
              <h2>Пространство <em>знаний.</em></h2>
              <p>Четыре направления для комплексного развития языка.</p>
            </div>
          </div>

          <div className="dk-areas-grid">
            {learningAreas.map((area, index) => (
              <button
                type="button"
                className="dk-area-card"
                key={area.id}
                onClick={() => onNavigate(area.id)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="dk-area-top">
                  <span>{area.number}</span>
                  <span className="dk-area-symbol">{area.symbol}</span>
                </div>

                <div className="dk-area-bottom">
                  <span className="dk-area-subtitle">{area.subtitle}</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <span className="dk-area-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        {/* BRAND MESSAGE */}

        <section className="dk-quote">
          <div className="dk-quote-copy">
            <span className="dk-eyebrow">LEARN WITH PURPOSE</span>
            <h2>Каждый урок — новая перспектива.</h2>
            <p>
              Последовательность, любопытство и стремление к знаниям.
            </p>
          </div>
          <div className="dk-quote-mark">“</div>
        </section>

        <footer className="dk-footer">
          <span>DENKRAUM © 2026</span>
          <span>LANGUAGE · CULTURE · KNOWLEDGE</span>
          <span>{totals.topics} TOPICS IN CURRICULUM</span>
        </footer>
      </main>
    </>
  )
}