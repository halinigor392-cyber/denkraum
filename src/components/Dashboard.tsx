import { useEffect, useState } from 'react'
import { getLearningPrograms, type LearningProgram } from '../lib/learningProgram'

type DashboardProps = { user: string; onNavigate: (page: string) => void }
type ProgramTotals = { levels: number; modules: number; topics: number }

const slides = [
  { id: 'grammar', label: 'GRAMMAR', kicker: 'BUILD A STRONG FOUNDATION', title: 'Понимай', accent: 'структуру.', description: 'Разбирайся в логике английского языка: от базовых конструкций до сложных грамматических систем.', action: 'Изучать грамматику', note: 'STRUCTURE · CLARITY · CONFIDENCE' },
  { id: 'vocabulary', label: 'VOCABULARY', kicker: 'MAKE EVERY WORD COUNT', title: 'Расширяй', accent: 'горизонты.', description: 'Собирай точную лексику, замечай оттенки значений и учись использовать слова в естественном контексте.', action: 'Открыть словарь', note: 'WORDS · CONTEXT · MEANING' },
  { id: 'practice', label: 'PRACTICE', kicker: 'TURN KNOWLEDGE INTO SKILL', title: 'Говори', accent: 'свободнее.', description: 'Закрепляй знания в заданиях и постепенно развивай чтение, аудирование, письмо и разговорную речь.', action: 'Перейти к практике', note: 'LISTEN · WRITE · SPEAK' },
]

const learningAreas = [
  { id: 'grammar', title: 'Грамматика', subtitle: 'THE STRUCTURE OF LANGUAGE', description: 'Правила, времена и языковые конструкции.', symbol: 'Aa' },
  { id: 'vocabulary', title: 'Словарь', subtitle: 'WORDS & EXPRESSIONS', description: 'Лексика, выражения и примеры употребления.', symbol: 'Ab' },
  { id: 'practice', title: 'Практика', subtitle: 'LEARN BY DOING', description: 'Упражнения для развития языковых навыков.', symbol: '↗' },
  { id: 'progress', title: 'Прогресс', subtitle: 'YOUR DEVELOPMENT', description: 'Результаты обучения и динамика развития.', symbol: '✳' },
]

function FeatureArtwork({ kind }: { kind: string }) {
  if (kind === 'vocabulary') return (
    <div className="dk-artwork dk-artwork-vocabulary" aria-hidden="true">
      <div className="dk-art-orbit dk-orbit-one" /><div className="dk-art-orbit dk-orbit-two" />
      <div className="dk-word-card dk-word-card-back"><span>02 / CONTEXT</span><strong>meaning</strong><i>the idea behind a word</i></div>
      <div className="dk-word-card dk-word-card-front"><span>WORD OF THE DAY</span><strong>perspective</strong><i>/pəˈspektɪv/</i><div className="dk-word-divider" /><small>a way of seeing something</small></div>
      <span className="dk-art-stamp">LEXICON<br />№ 002</span><span className="dk-art-spark dk-spark-one">✳</span><span className="dk-art-spark dk-spark-two">✳</span>
    </div>
  )
  if (kind === 'practice') return (
    <div className="dk-artwork dk-artwork-practice" aria-hidden="true">
      <div className="dk-practice-ring" />
      <div className="dk-chat-card dk-chat-card-one"><span>YOU</span><strong>What do you think?</strong><i>09:41</i></div>
      <div className="dk-chat-card dk-chat-card-two"><span>DENKRAUM</span><strong>Let's explore the idea.</strong><i>09:42</i></div>
      <div className="dk-waveform">{Array.from({ length: 25 }, (_, index) => <span key={index} style={{ '--bar': (18 + ((index * 17) % 48)) + 'px' } as React.CSSProperties} />)}</div>
      <span className="dk-art-stamp">SPEAK<br />WITH EASE</span>
    </div>
  )
  return (
    <div className="dk-artwork dk-artwork-grammar" aria-hidden="true">
      <div className="dk-art-orbit dk-orbit-one" /><div className="dk-art-orbit dk-orbit-two" />
      <div className="dk-grammar-letter">Aa</div>
      <div className="dk-grammar-note dk-note-top"><span>01 / TENSES</span><strong>Present</strong><i>Perfect Continuous</i></div>
      <div className="dk-grammar-note dk-note-bottom"><span>02 / STRUCTURE</span><strong>Subject + have been</strong><i>+ verb-ing</i></div>
      <span className="dk-art-stamp">LANGUAGE<br />SYSTEM</span><span className="dk-art-spark dk-spark-one">✳</span><span className="dk-art-spark dk-spark-two">✳</span>
    </div>
  )
}

const styles = `
.dk-dashboard{--dk-ink:#191a18;--dk-muted:#77766f;--dk-line:#d8d6ce;width:min(100% - 64px,1500px);margin:0 auto;padding:34px 0 82px;color:var(--dk-ink);font-family:'DM Sans',sans-serif;animation:dk-enter .7s ease both}
.dk-dashboard *,.dk-dashboard *:before,.dk-dashboard *:after{box-sizing:border-box}
@keyframes dk-enter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes dk-float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(1deg)}}
@keyframes dk-spin{to{transform:rotate(360deg)}}@keyframes dk-reveal{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.dk-hero{position:relative;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);min-height:540px;overflow:hidden;isolation:isolate;background:#e6e6e1;border:1px solid #d9d9d2}
.dk-hero:before{position:absolute;inset:0;z-index:-1;content:'';background:radial-gradient(circle at 74% 46%,rgba(255,255,255,.8),transparent 36%),linear-gradient(120deg,rgba(255,255,255,.28),transparent 62%)}
.dk-hero-copy{position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:65px clamp(30px,5vw,76px)}
.dk-eyebrow{display:inline-flex;align-items:center;gap:10px;color:#6e6f66;font-size:9px;font-weight:800;letter-spacing:2.1px}
.dk-eyebrow:before{width:22px;height:1px;background:#758a36;content:''}
.dk-slide-count{display:flex;align-items:center;gap:10px;margin-bottom:25px;color:#88877f;font-size:10px;letter-spacing:1.8px}.dk-slide-count strong{color:#191a18;font-size:13px}
.dk-hero h1{margin:23px 0 18px;color:#191a18;font-family:'Manrope',sans-serif;font-size:clamp(48px,5.5vw,78px);font-weight:800;letter-spacing:-5px;line-height:.94}.dk-hero h1 span{display:block;color:#7e9147}
.dk-hero-description{max-width:420px;margin:0;color:#65665f;font-size:13px;line-height:1.9}
.dk-hero-action{display:inline-flex;align-items:center;gap:28px;min-height:48px;margin-top:28px;padding:0 19px;border:0;background:#191a18;color:white;font:inherit;font-size:11px;font-weight:700;cursor:pointer;transition:background .25s,transform .25s}.dk-hero-action:hover{background:#657a31;transform:translateY(-3px)}.dk-hero-action span{font-size:17px}
.dk-hero-note{margin-top:25px;color:#8b8a82;font-size:8px;font-weight:800;letter-spacing:1.8px}
.dk-hero-stage{position:relative;min-width:0;display:flex;align-items:center;justify-content:center;padding:38px 34px 75px;overflow:hidden}
.dk-hero-word{position:absolute;top:48px;left:50%;width:100%;transform:translateX(-50%);overflow:hidden;color:rgba(25,26,24,.075);font-family:'Manrope',sans-serif;font-size:clamp(60px,10vw,142px);font-weight:800;letter-spacing:-8px;line-height:.9;text-align:center;white-space:nowrap;pointer-events:none}
.dk-slide-track{position:relative;z-index:1;display:flex;width:100%;height:360px;transition:transform 850ms cubic-bezier(.22,.8,.22,1)}
.dk-slide-panel{display:flex;flex:0 0 100%;align-items:center;justify-content:center;min-width:0}
.dk-artwork{position:relative;width:min(100%,510px);height:350px;display:flex;align-items:center;justify-content:center;animation:dk-float 6s ease-in-out infinite}
.dk-art-orbit,.dk-practice-ring{position:absolute;width:300px;height:300px;border:1px solid rgba(25,26,24,.15);border-radius:50%}.dk-orbit-two{width:240px;height:240px;border-style:dashed;border-color:rgba(117,138,54,.42);animation:dk-spin 42s linear infinite}
.dk-grammar-letter{position:relative;z-index:1;color:#242520;font-family:Georgia,serif;font-size:190px;font-style:italic;letter-spacing:-17px;text-shadow:12px 15px 0 rgba(25,26,24,.07)}
.dk-grammar-note{position:absolute;z-index:2;display:flex;flex-direction:column;gap:5px;width:205px;padding:16px 18px;background:rgba(251,250,246,.92);border:1px solid rgba(25,26,24,.13);box-shadow:0 18px 38px rgba(25,26,24,.1)}
.dk-grammar-note span,.dk-word-card span,.dk-chat-card span{color:#85857c;font-size:8px;font-weight:800;letter-spacing:1.3px}.dk-grammar-note strong{color:#252620;font-family:Georgia,serif;font-size:22px;font-weight:500}.dk-grammar-note i{color:#7b8f43;font-family:Georgia,serif;font-size:14px}
.dk-note-top{top:28px;right:4%;transform:rotate(4deg)}.dk-note-bottom{bottom:26px;left:0;transform:rotate(-4deg)}
.dk-art-stamp{position:absolute;right:3%;bottom:4%;color:#818177;font-size:8px;font-weight:800;letter-spacing:1.5px;line-height:1.6;text-align:right}.dk-art-spark{position:absolute;color:#8ba34a;font-size:25px}.dk-spark-one{top:12%;left:15%}.dk-spark-two{right:14%;bottom:18%;font-size:17px}
.dk-word-card{position:absolute;display:flex;flex-direction:column;gap:8px;width:245px;min-height:160px;padding:22px 24px;border:1px solid rgba(25,26,24,.13);background:#fbfaf6;box-shadow:0 22px 45px rgba(25,26,24,.12)}
.dk-word-card strong{color:#22231f;font-family:Georgia,serif;font-size:30px;font-style:italic;font-weight:500}.dk-word-card i{color:#7c8f47;font-family:Georgia,serif;font-size:14px}.dk-word-card-front{z-index:2;transform:translate(-12px,18px) rotate(-5deg)}.dk-word-card-back{z-index:1;transform:translate(95px,-75px) rotate(7deg);opacity:.8}.dk-word-divider{width:100%;height:1px;margin:3px 0;background:#d8d8ce}.dk-word-card small{color:#77776f;font-size:10px}
.dk-practice-ring{width:320px;height:320px;border-color:rgba(117,138,54,.32)}.dk-chat-card{position:absolute;z-index:2;display:flex;flex-direction:column;gap:9px;width:235px;padding:18px 20px;background:#fbfaf6;border:1px solid rgba(25,26,24,.13);box-shadow:0 18px 42px rgba(25,26,24,.1)}.dk-chat-card strong{font-family:Georgia,serif;font-size:19px;font-weight:500}.dk-chat-card i{align-self:flex-end;color:#9a998f;font-size:9px;font-style:normal}.dk-chat-card-one{top:48px;left:3%;transform:rotate(-5deg)}.dk-chat-card-two{right:0;bottom:72px;transform:rotate(4deg)}
.dk-waveform{position:absolute;bottom:35px;left:11%;display:flex;align-items:center;gap:4px;height:55px}.dk-waveform span{display:block;width:4px;height:var(--bar);max-height:48px;border-radius:5px;background:#91a650;opacity:.8}
.dk-slider-controls{position:absolute;right:35px;bottom:28px;z-index:4;display:flex;align-items:center;gap:10px}.dk-arrow{display:grid;width:42px;height:42px;place-items:center;border:1px solid rgba(25,26,24,.2);border-radius:50%;background:rgba(251,250,246,.8);color:#191a18;font-size:20px;cursor:pointer;transition:.2s}.dk-arrow:hover{border-color:#191a18;background:#191a18;color:white}
.dk-slider-dots{display:flex;align-items:center;gap:7px;margin-right:8px}.dk-slider-dot{width:6px;height:6px;padding:0;border:0;border-radius:10px;background:#aaa99f;cursor:pointer;transition:width .3s,background .3s}.dk-slider-dot.active{width:25px;background:#7e9147}
.dk-show-details{display:flex;align-items:center;justify-content:space-between;gap:18px;width:100%;margin-top:13px;padding:17px 20px;border:1px solid var(--dk-line);background:rgba(251,250,246,.55);color:#191a18;text-align:left;cursor:pointer}.dk-show-details strong{font-size:11px;letter-spacing:.4px}.dk-show-details span{color:#788c43;font-size:17px;transition:transform .25s}.dk-show-details[aria-expanded=true] span{transform:rotate(45deg)}
.dk-details-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:1px;background:var(--dk-line);animation:dk-reveal .35s ease both}.dk-detail{min-height:115px;padding:20px;background:#f6f5f0}.dk-detail small{color:#85857c;font-size:8px;font-weight:800;letter-spacing:1.4px}.dk-detail strong{display:block;margin-top:12px;font-family:Georgia,serif;font-size:23px;font-weight:500}
.dk-section{margin-top:70px}.dk-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:23px}.dk-section-heading h2{margin:12px 0 0;color:#191a18;font-family:'Manrope',sans-serif;font-size:clamp(28px,3.4vw,46px);font-weight:750;letter-spacing:-2px;line-height:1.05}.dk-section-heading h2 em{color:#7e9147;font-style:normal}.dk-section-heading p{margin:10px 0 0;color:var(--dk-muted);font-size:12px;line-height:1.8}.dk-section-note{color:#85857c;font-size:8px;font-weight:800;letter-spacing:1.6px}
.dk-program-counter{display:flex;align-items:center;gap:10px;color:#77776f;font-size:8px;font-weight:800;letter-spacing:1.5px}.dk-program-counter strong{color:#7e9147;font-family:Georgia,serif;font-size:34px;font-weight:500}.dk-program{margin-top:16px;border:1px solid var(--dk-line);background:rgba(251,250,246,.6)}.dk-program-title{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 25px;border-bottom:1px solid var(--dk-line)}.dk-program-title h3{margin:6px 0 0;font-family:Georgia,serif;font-size:27px;font-weight:500}.dk-program-title p{margin:6px 0 0;color:var(--dk-muted);font-size:11px;line-height:1.7}.dk-program-arrow{color:#7e9147;font-size:24px}
.dk-level-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--dk-line)}.dk-level-card{display:flex;min-width:0;min-height:165px;flex-direction:column;padding:21px;border:0;background:#f6f5f0;color:#191a18;text-align:left;cursor:pointer;transition:background .25s}.dk-level-card:hover{background:#fff}.dk-level-top{display:flex;justify-content:space-between;color:#85857c;font-size:9px;letter-spacing:1.4px}.dk-level-top span:last-child{color:#7e9147;font-size:17px}.dk-level-main{margin:16px 0}.dk-level-cefr{color:#7e9147;font-family:Georgia,serif;font-size:34px;font-style:italic}.dk-level-main h4{margin:3px 0 0;font-family:Georgia,serif;font-size:18px;font-weight:500}.dk-level-footer{display:flex;flex-wrap:wrap;gap:15px;margin-top:auto;color:#77776f;font-size:9px}.dk-level-line{height:2px;margin-top:13px;background:#d9d9d1;transition:background .25s}.dk-level-card:hover .dk-level-line{background:#91a650}.dk-secondary-button{display:inline-flex;align-items:center;gap:25px;min-height:43px;margin-top:14px;padding:0 16px;border:1px solid var(--dk-line);background:transparent;color:#191a18;font:inherit;font-size:10px;font-weight:700;cursor:pointer;transition:.2s}.dk-secondary-button:hover{border-color:#7e9147;background:#eeefe6}.dk-secondary-button span{color:#7e9147;font-size:16px}
.dk-stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--dk-line);background:var(--dk-line);gap:1px}.dk-stat{min-width:0;min-height:145px;padding:20px;background:#f6f5f0;transition:background .2s}.dk-stat:hover{background:#fff}.dk-stat-top{display:flex;justify-content:space-between;color:#85857c;font-size:8px;font-weight:800;letter-spacing:1.5px}.dk-stat-decoration{color:#91a650;font-size:16px}.dk-stat-value{min-height:49px;margin-top:8px;color:#191a18;font-family:Georgia,serif;font-size:39px}.dk-stat h3{margin:0;font-size:10px;font-weight:750}.dk-stat p{margin:6px 0 0;color:var(--dk-muted);font-size:9px}.dk-skeleton{display:block;width:42px;height:28px;margin-top:5px;background:#deded4;animation:dk-float 1.5s infinite}
.dk-areas-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;border:1px solid var(--dk-line);background:var(--dk-line)}.dk-area-card{position:relative;display:flex;min-width:0;min-height:220px;flex-direction:column;justify-content:space-between;padding:22px;overflow:hidden;border:0;background:#f6f5f0;color:#191a18;text-align:left;cursor:pointer;transition:background .25s}.dk-area-card:hover{background:#fff}.dk-area-card:after{position:absolute;right:-35px;bottom:-60px;width:150px;height:150px;border:1px solid rgba(117,138,54,.25);border-radius:50%;content:'';transition:transform .45s}.dk-area-card:hover:after{transform:scale(1.3)}.dk-area-top{display:flex;justify-content:space-between;color:#85857c;font-size:9px;font-weight:800;letter-spacing:1.4px}.dk-area-symbol{color:#7e9147;font-family:Georgia,serif;font-size:31px;font-style:italic}.dk-area-bottom{position:relative;z-index:1}.dk-area-subtitle{color:#7e9147;font-size:8px;font-weight:800;letter-spacing:1.2px}.dk-area-bottom h3{margin:9px 0;font-family:Georgia,serif;font-size:27px;font-weight:500}.dk-area-bottom p{max-width:220px;margin:0;color:var(--dk-muted);font-size:10px;line-height:1.8}.dk-area-arrow{position:absolute;right:20px;bottom:20px;z-index:2;color:#7e9147;font-size:18px;transition:transform .2s}.dk-area-card:hover .dk-area-arrow{transform:translate(4px,-4px)}
.dk-message,.dk-empty-state{padding:22px;border:1px solid var(--dk-line);background:rgba(251,250,246,.7);color:var(--dk-muted);font-size:11px;line-height:1.8}.dk-message-error{color:#87523c;background:#f3e8e1}.dk-loading-dot{display:inline-block;width:7px;height:7px;margin-right:10px;border-radius:50%;background:#91a650;animation:dk-float 1s infinite}.dk-empty-state{padding:38px 20px;text-align:center}.dk-empty-state>span{color:#7e9147;font-family:Georgia,serif;font-size:38px}.dk-empty-state h3{margin:10px 0 6px;font-family:Georgia,serif;font-size:26px;font-weight:500}.dk-empty-state p{margin:0;color:var(--dk-muted);font-size:11px}
.dk-footer{display:flex;justify-content:space-between;gap:16px;margin-top:55px;padding-top:20px;border-top:1px solid var(--dk-line);color:#85857c;font-size:8px;font-weight:800;letter-spacing:1.4px}
@media(max-width:1000px){.dk-hero{grid-template-columns:1fr 1fr;min-height:490px}.dk-hero-copy{padding-inline:32px}.dk-hero h1{font-size:clamp(46px,6vw,66px)}.dk-artwork{transform:scale(.88)}.dk-areas-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:720px){.dk-dashboard{width:calc(100% - 30px);padding-top:22px}.dk-hero{grid-template-columns:1fr;min-height:0}.dk-hero-copy{padding:35px 25px 20px}.dk-hero h1{margin:18px 0 14px;font-size:clamp(48px,12vw,70px);letter-spacing:-3.5px}.dk-hero-description{font-size:12px}.dk-hero-stage{min-height:345px;padding:10px 10px 62px}.dk-slide-track{height:300px}.dk-artwork{transform:scale(.78);transform-origin:center}.dk-hero-word{top:24px;font-size:18vw;letter-spacing:-5px}.dk-slider-controls{right:17px;bottom:13px}.dk-arrow{width:36px;height:36px}.dk-section{margin-top:48px}.dk-section-heading{align-items:flex-start}.dk-section-note{display:none}.dk-level-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-details-grid{grid-template-columns:1fr}.dk-detail{min-height:90px}.dk-footer{flex-direction:column;gap:9px}}
@media(max-width:430px){.dk-hero-copy{padding-inline:20px}.dk-hero-stage{min-height:300px}.dk-slide-track{height:260px}.dk-artwork{transform:scale(.66)}.dk-level-grid,.dk-areas-grid{grid-template-columns:1fr}.dk-level-card{min-height:145px}.dk-area-card{min-height:185px}.dk-program-title{padding:18px}.dk-section-heading h2{font-size:31px}}
@media(prefers-reduced-motion:reduce){.dk-dashboard *,.dk-dashboard *:before,.dk-dashboard *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}

/* Unified Shakuro-inspired editorial redesign */
.dk-dashboard{--dk-ink:#17221d;--dk-muted:#68756d;--dk-line:rgba(23,34,29,.14);width:min(100% - 76px,1560px);padding-top:28px;color:#17221d}
.dk-dashboard .dk-hero{min-height:610px;border:0;background:linear-gradient(112deg,#e8ece3 0%,#e1e8dc 46%,#d6e0d1 100%);box-shadow:0 28px 80px rgba(31,49,38,.09);animation:dk-hero-arrive 1.05s cubic-bezier(.2,.8,.2,1) both}
@keyframes dk-hero-arrive{from{opacity:0;transform:translateY(42px) scale(.985);clip-path:inset(8% 0 0)}to{opacity:1;transform:translateY(0) scale(1);clip-path:inset(0)}}
@keyframes dk-copy-arrive{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:translateX(0)}}
.dk-dashboard .dk-hero:before{background:radial-gradient(ellipse at 80% 44%,rgba(255,255,255,.78),transparent 38%),linear-gradient(105deg,rgba(255,255,255,.2),transparent 65%)}
.dk-dashboard .dk-hero-copy{padding:70px clamp(36px,6vw,92px);animation:dk-copy-arrive .9s .18s both}
.dk-dashboard .dk-eyebrow{color:#647b59;letter-spacing:2.4px}.dk-dashboard .dk-eyebrow:before{background:#879d70}
.dk-dashboard .dk-hero h1{margin-top:28px;color:#17221d;font-size:clamp(58px,6.2vw,90px);letter-spacing:-5.5px;line-height:.91}
.dk-dashboard .dk-hero h1 span{color:#718b63}.dk-dashboard .dk-hero-description{max-width:450px;color:#58675d;font-size:14px;line-height:2}
.dk-dashboard .dk-hero-action{min-height:54px;margin-top:34px;padding:0 24px;background:#20352a;color:#f6f7f1;letter-spacing:.2px}
.dk-dashboard .dk-hero-action:hover{background:#6d875e}.dk-dashboard .dk-hero-note{color:#788878}
.dk-dashboard .dk-hero-word{top:42px;color:rgba(28,48,35,.07);font-size:clamp(68px,10vw,150px);letter-spacing:-9px}
.dk-dashboard .dk-artwork{animation:dk-float 7s ease-in-out infinite}
.dk-dashboard .dk-art-orbit,.dk-dashboard .dk-practice-ring{border-color:rgba(48,75,54,.18)}.dk-dashboard .dk-orbit-two{border-color:rgba(113,139,99,.5)}
.dk-dashboard .dk-grammar-letter{color:#25382b}
.dk-dashboard .dk-grammar-note,.dk-dashboard .dk-word-card,.dk-dashboard .dk-chat-card{border:0;border-bottom:2px solid rgba(104,132,91,.42);border-radius:2px;background:rgba(250,250,245,.94);box-shadow:0 24px 55px rgba(36,55,40,.12)}
.dk-dashboard .dk-grammar-note strong,.dk-dashboard .dk-word-card strong,.dk-dashboard .dk-chat-card strong{color:#24362a}
.dk-dashboard .dk-grammar-note i,.dk-dashboard .dk-word-card i{color:#718b63}
.dk-dashboard .dk-art-stamp,.dk-dashboard .dk-grammar-note span,.dk-dashboard .dk-word-card span,.dk-dashboard .dk-chat-card span{color:#718071}
.dk-dashboard .dk-waveform span{background:#809a70}
.dk-dashboard .dk-slider-controls{right:42px;bottom:34px}.dk-dashboard .dk-arrow{width:46px;height:46px;border-color:rgba(32,53,42,.2);background:rgba(250,250,245,.78);color:#20352a}
.dk-dashboard .dk-arrow:hover{background:#20352a;color:white}.dk-dashboard .dk-slider-dot{background:#aab5a1}.dk-dashboard .dk-slider-dot.active{background:#607d55}
.dk-dashboard .dk-show-details{margin:0;padding:22px 28px;border:0;border-bottom:1px solid rgba(32,53,42,.18);background:#e9ede5;color:#20352a}
.dk-dashboard .dk-show-details:hover{background:#e1e8dc}
.dk-dashboard .dk-details-grid{gap:0;margin:0;background:transparent;border-bottom:1px solid var(--dk-line)}
.dk-dashboard .dk-detail{padding:27px 28px;background:#edf0e9}.dk-dashboard .dk-detail+.dk-detail{border-left:1px solid var(--dk-line)}
.dk-dashboard .dk-detail small{color:#71866a}.dk-dashboard .dk-detail strong{color:#24362a;font-size:24px}
.dk-dashboard .dk-section{margin-top:82px}.dk-dashboard .dk-section-heading{margin-bottom:30px}
.dk-dashboard .dk-section-heading h2{color:#20352a;font-size:clamp(34px,4vw,54px);letter-spacing:-2.6px}.dk-dashboard .dk-section-heading h2 em{color:#718b63}
.dk-dashboard .dk-section-heading p{color:#6c796f;font-size:13px}.dk-dashboard .dk-section-note,.dk-dashboard .dk-program-counter span{color:#778578}
.dk-dashboard .dk-program-counter strong{color:#718b63}
.dk-dashboard .dk-program{margin-top:20px;border:0;border-top:1px solid var(--dk-line);border-bottom:1px solid var(--dk-line);background:transparent}
.dk-dashboard .dk-program-title{padding:26px 4px;border-bottom:1px solid var(--dk-line)}.dk-dashboard .dk-program-title h3{color:#20352a;font-size:32px}
.dk-dashboard .dk-program-title p{color:#6c796f}.dk-dashboard .dk-program-arrow{color:#718b63;font-size:30px}
.dk-dashboard .dk-level-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:0;background:transparent}
.dk-dashboard .dk-level-card{min-height:190px;padding:25px 24px;border:0;border-bottom:1px solid var(--dk-line);background:transparent;transition:background .3s,padding .3s}
.dk-dashboard .dk-level-card+.dk-level-card{border-left:1px solid var(--dk-line)}.dk-dashboard .dk-level-card:hover{padding-top:19px;background:rgba(228,235,224,.55)}
.dk-dashboard .dk-level-top{color:#7d897d}.dk-dashboard .dk-level-top span:last-child{color:#718b63}
.dk-dashboard .dk-level-cefr{color:#718b63;font-size:40px}.dk-dashboard .dk-level-main h4{color:#24362a;font-size:20px}
.dk-dashboard .dk-level-footer{color:#718071}.dk-dashboard .dk-level-line{background:rgba(113,139,99,.18)}.dk-dashboard .dk-level-card:hover .dk-level-line{background:#8ca47c}
.dk-dashboard .dk-secondary-button{margin-top:20px;border-color:rgba(32,53,42,.22);color:#20352a}.dk-dashboard .dk-secondary-button:hover{background:#e8ede4;border-color:#718b63}
.dk-dashboard .dk-stats-grid{gap:0;border:0;border-top:1px solid var(--dk-line);border-bottom:1px solid var(--dk-line);background:transparent}
.dk-dashboard .dk-stat{min-height:160px;padding:24px 22px;background:transparent}.dk-dashboard .dk-stat+.dk-stat{border-left:1px solid var(--dk-line)}
.dk-dashboard .dk-stat:hover{background:rgba(228,235,224,.45)}.dk-dashboard .dk-stat-top{color:#7b897c}
.dk-dashboard .dk-stat-decoration{color:#829b70}.dk-dashboard .dk-skeleton{background:#dfe7d9}
.dk-dashboard .dk-stat-value{color:#20352a;font-size:45px}.dk-dashboard .dk-stat h3{color:#34463a;font-size:11px}.dk-dashboard .dk-stat p{color:#778378}
.dk-dashboard .dk-areas-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border:0;border-top:1px solid var(--dk-line);border-bottom:1px solid var(--dk-line);background:transparent}
.dk-dashboard .dk-area-card{min-height:255px;padding:26px 24px;border:0;background:transparent}
.dk-dashboard .dk-area-card+.dk-area-card{border-left:1px solid var(--dk-line)}.dk-dashboard .dk-area-card:hover{background:rgba(228,235,224,.55)}
.dk-dashboard .dk-area-card:after{border-color:rgba(113,139,99,.24)}.dk-dashboard .dk-area-symbol{color:#718b63;font-size:39px}
.dk-dashboard .dk-area-subtitle{color:#71866a}.dk-dashboard .dk-area-bottom h3{color:#24362a;font-size:32px}
.dk-dashboard .dk-area-bottom p{color:#6c796f;font-size:11px}.dk-dashboard .dk-area-arrow{color:#718b63}
.dk-dashboard .dk-message,.dk-dashboard .dk-empty-state{border:0;border-top:1px solid var(--dk-line);border-bottom:1px solid var(--dk-line);background:rgba(232,237,228,.55);color:#6c796f}
.dk-dashboard .dk-footer{border-color:var(--dk-line);color:#7a877c}
@media(max-width:1000px){.dk-dashboard{width:calc(100% - 48px)}.dk-dashboard .dk-hero{min-height:550px}.dk-dashboard .dk-areas-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-dashboard .dk-area-card:nth-child(3){border-left:0;border-top:1px solid var(--dk-line)}.dk-dashboard .dk-area-card:nth-child(4){border-top:1px solid var(--dk-line)}}
@media(max-width:720px){.dk-dashboard{width:calc(100% - 30px)}.dk-dashboard .dk-hero{min-height:0}.dk-dashboard .dk-hero-copy{padding:38px 25px 22px}.dk-dashboard .dk-hero h1{font-size:clamp(52px,12vw,76px)}.dk-dashboard .dk-hero-stage{min-height:345px}.dk-dashboard .dk-level-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-dashboard .dk-level-card:nth-child(odd){border-left:0}.dk-dashboard .dk-level-card:nth-child(even){border-left:1px solid var(--dk-line)}.dk-dashboard .dk-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dk-dashboard .dk-stat:nth-child(odd){border-left:0}.dk-dashboard .dk-stat:nth-child(n+3){border-top:1px solid var(--dk-line)}.dk-dashboard .dk-detail+.dk-detail{border-left:0;border-top:1px solid var(--dk-line)}}
@media(max-width:430px){.dk-dashboard .dk-level-grid,.dk-dashboard .dk-areas-grid{grid-template-columns:1fr}.dk-dashboard .dk-level-card+.dk-level-card,.dk-dashboard .dk-area-card+.dk-area-card{border-left:0}.dk-dashboard .dk-area-card{min-height:205px}.dk-dashboard .dk-area-card:nth-child(n){border-top:1px solid var(--dk-line)}}
@media(prefers-reduced-motion:reduce){.dk-dashboard .dk-hero,.dk-dashboard .dk-hero-copy{animation:none}}


/* FULL-BLEED EDITORIAL LAYOUT — no centered card/container */
.dk-dashboard{
  width:100%!important;max-width:none!important;margin:0!important;
  padding:0 0 0!important;overflow:visible!important;
  background:#f3f4ef!important;color:#17221d!important;
}
.dk-dashboard .dk-hero{
  width:100%;min-height:calc(100svh - 94px);margin:0;
  grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);
  border:0!important;border-radius:0!important;box-shadow:none!important;
  background:linear-gradient(115deg,#e8ece5 0%,#e1e8df 50%,#d8e1d5 100%)!important;
  animation:dk-fullscreen-arrive 1.05s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes dk-fullscreen-arrive{
  from{opacity:0;transform:translateY(30px);clip-path:inset(5% 0 0)}
  to{opacity:1;transform:translateY(0);clip-path:inset(0)}
}
.dk-dashboard .dk-hero-copy{padding:clamp(50px,8vw,130px) clamp(28px,8vw,140px)}
.dk-dashboard .dk-hero h1{font-size:clamp(64px,8vw,118px);letter-spacing:-.075em;line-height:.9}
.dk-dashboard .dk-hero-description{max-width:490px;font-size:clamp(14px,1.15vw,17px);line-height:1.9}
.dk-dashboard .dk-hero-stage{padding:40px clamp(20px,6vw,90px) 90px}
.dk-dashboard .dk-slide-track{height:min(48vh,500px);min-height:360px}
.dk-dashboard .dk-artwork{width:min(100%,600px);height:100%;max-height:500px;transform:scale(1.08)}
.dk-dashboard .dk-show-details{
  width:100%;margin:0;padding:24px clamp(28px,8vw,140px);
  border:0;border-bottom:1px solid rgba(23,34,29,.14);
  background:#e9ede7;color:#20352a;
}
.dk-dashboard .dk-details-grid{
  margin:0;padding:0 clamp(28px,8vw,140px);
  background:#e9ede7;border:0;border-bottom:1px solid rgba(23,34,29,.14);
}
.dk-dashboard .dk-detail{padding:32px 24px;background:transparent}
.dk-dashboard .dk-detail+.dk-detail{border-left:1px solid rgba(23,34,29,.14)}
.dk-dashboard .dk-section{
  width:100%;margin:0;padding:clamp(58px,7vw,104px) clamp(28px,8vw,140px);
  background:#f3f4ef;
}
.dk-dashboard .dk-section:nth-of-type(odd){background:#edf0e9}
.dk-dashboard .dk-section-heading{margin-bottom:34px}
.dk-dashboard .dk-section-heading h2{font-size:clamp(38px,5vw,68px);letter-spacing:-.065em}
.dk-dashboard .dk-program{
  margin:28px 0 0;border:0;border-top:1px solid rgba(23,34,29,.17);
  border-bottom:1px solid rgba(23,34,29,.17);background:transparent;
}
.dk-dashboard .dk-program-title{padding:30px 0}
.dk-dashboard .dk-level-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:0;background:transparent}
.dk-dashboard .dk-level-card{
  min-height:205px;padding:28px 26px;background:transparent;
  border:0;border-top:1px solid rgba(23,34,29,.14);
}
.dk-dashboard .dk-level-card+.dk-level-card{border-left:1px solid rgba(23,34,29,.14)}
.dk-dashboard .dk-level-card:hover{background:rgba(215,225,211,.45)}
.dk-dashboard .dk-level-top{justify-content:flex-end}
.dk-dashboard .dk-level-top span:first-child:not(:last-child){display:none}
.dk-dashboard .dk-stats-grid{
  grid-template-columns:repeat(4,minmax(0,1fr));gap:0;
  border:0;border-top:1px solid rgba(23,34,29,.16);
  border-bottom:1px solid rgba(23,34,29,.16);background:transparent;
}
.dk-dashboard .dk-stat{min-height:185px;padding:28px 25px;background:transparent}
.dk-dashboard .dk-stat+.dk-stat{border-left:1px solid rgba(23,34,29,.16)}
.dk-dashboard .dk-stat-top{justify-content:flex-end}
.dk-dashboard .dk-stat-value{font-size:clamp(42px,5vw,64px)}
.dk-dashboard .dk-areas-grid{
  grid-template-columns:repeat(4,minmax(0,1fr));gap:0;
  border:0;border-top:1px solid rgba(23,34,29,.16);
  border-bottom:1px solid rgba(23,34,29,.16);background:transparent;
}
.dk-dashboard .dk-area-card{
  min-height:290px;padding:32px 28px;background:transparent;border:0;
}
.dk-dashboard .dk-area-card+.dk-area-card{border-left:1px solid rgba(23,34,29,.16)}
.dk-dashboard .dk-area-card:hover{background:rgba(215,225,211,.48)}
.dk-dashboard .dk-area-symbol{font-size:clamp(42px,5vw,64px)}
.dk-dashboard .dk-area-bottom h3{font-size:clamp(30px,3vw,42px)}
.dk-dashboard .dk-footer{
  margin:0;padding:26px clamp(28px,8vw,140px);
  border-top:1px solid rgba(23,34,29,.16);background:#e9ede7;
}
@media(max-width:900px){
  .dk-dashboard .dk-hero{min-height:calc(100svh - 110px);grid-template-columns:1fr 1fr}
  .dk-dashboard .dk-hero-copy{padding:48px 30px}
  .dk-dashboard .dk-hero-stage{padding-inline:18px}
  .dk-dashboard .dk-areas-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dk-dashboard .dk-area-card:nth-child(3){border-left:0;border-top:1px solid rgba(23,34,29,.16)}
  .dk-dashboard .dk-area-card:nth-child(4){border-top:1px solid rgba(23,34,29,.16)}
}
@media(max-width:680px){
  .dk-dashboard .dk-hero{min-height:0;grid-template-columns:1fr}
  .dk-dashboard .dk-hero-copy{padding:52px 24px 18px}
  .dk-dashboard .dk-hero h1{font-size:clamp(58px,14vw,86px)}
  .dk-dashboard .dk-hero-stage{min-height:360px;padding:0 12px 68px}
  .dk-dashboard .dk-slide-track{height:290px;min-height:290px}
  .dk-dashboard .dk-artwork{transform:scale(.82)}
  .dk-dashboard .dk-section{padding:58px 24px}
  .dk-dashboard .dk-level-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dk-dashboard .dk-level-card:nth-child(odd){border-left:0}
  .dk-dashboard .dk-level-card:nth-child(even){border-left:1px solid rgba(23,34,29,.14)}
  .dk-dashboard .dk-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dk-dashboard .dk-stat:nth-child(odd){border-left:0}
  .dk-dashboard .dk-stat:nth-child(n+3){border-top:1px solid rgba(23,34,29,.16)}
  .dk-dashboard .dk-details-grid{grid-template-columns:1fr;padding-inline:24px}
  .dk-dashboard .dk-detail+.dk-detail{border-left:0;border-top:1px solid rgba(23,34,29,.14)}
  .dk-dashboard .dk-footer{padding:24px;flex-direction:column}
}
@media(max-width:430px){
  .dk-dashboard .dk-level-grid,.dk-dashboard .dk-areas-grid{grid-template-columns:1fr}
  .dk-dashboard .dk-level-card+.dk-level-card,.dk-dashboard .dk-area-card+.dk-area-card{border-left:0}
  .dk-dashboard .dk-area-card{min-height:220px;border-top:1px solid rgba(23,34,29,.16)}
}
@media(prefers-reduced-motion:reduce){.dk-dashboard .dk-hero{animation:none}}


/* FULL-WIDTH EDITORIAL CANVAS */
.dk-dashboard{width:100%;max-width:none;margin:0;padding:clamp(18px,2.2vw,34px) clamp(22px,4.2vw,76px) 76px;overflow:hidden}
.dk-dashboard .dk-hero{width:100%;min-height:min(70vh,760px);border:0;border-radius:0;box-shadow:none;background:linear-gradient(112deg,#e8ece3 0%,#e1e8dc 48%,#d6e0d1 100%)}
.dk-dashboard .dk-hero-copy{padding-left:clamp(30px,5vw,88px)}
.dk-dashboard .dk-hero h1{font-size:clamp(58px,7vw,104px);letter-spacing:-.065em}
.dk-dashboard .dk-hero-description{max-width:490px;font-size:14px}
.dk-dashboard .dk-section{margin-top:clamp(58px,7vw,100px)}
.dk-dashboard .dk-section-heading{margin-bottom:30px}
.dk-dashboard .dk-section-heading h2{font-size:clamp(36px,4.3vw,62px)}
.dk-dashboard .dk-show-details{margin-top:0;padding:24px 4px;border:0;border-bottom:1px solid rgba(23,34,29,.2);background:transparent}
.dk-dashboard .dk-details-grid{gap:0;background:transparent;border-bottom:1px solid rgba(23,34,29,.16)}
.dk-dashboard .dk-detail{padding:26px 24px 30px 0;background:transparent;border-right:1px solid rgba(23,34,29,.13)}
.dk-dashboard .dk-detail:last-child{border-right:0;padding-left:24px}
.dk-dashboard .dk-detail:nth-child(2){padding-left:24px}
.dk-dashboard .dk-program{margin-top:24px;border:0;background:transparent}
.dk-dashboard .dk-program-title{padding:24px 0;border-bottom:1px solid rgba(23,34,29,.2)}
.dk-dashboard .dk-level-grid{gap:0;background:transparent;border-bottom:1px solid rgba(23,34,29,.18)}
.dk-dashboard .dk-level-card{min-height:205px;padding:25px 28px 24px 0;border-right:1px solid rgba(23,34,29,.14);background:transparent}
.dk-dashboard .dk-level-card:not(:first-child){padding-left:28px}
.dk-dashboard .dk-level-card:last-child{border-right:0}
.dk-dashboard .dk-level-card:hover{background:rgba(255,255,255,.35)}
.dk-dashboard .dk-stats-grid{gap:0;border:0;border-top:1px solid rgba(23,34,29,.18);border-bottom:1px solid rgba(23,34,29,.18);background:transparent}
.dk-dashboard .dk-stat{min-height:160px;padding:24px 25px 24px 0;border-right:1px solid rgba(23,34,29,.14);background:transparent}
.dk-dashboard .dk-stat:not(:first-child){padding-left:25px}
.dk-dashboard .dk-stat:last-child{border-right:0}
.dk-dashboard .dk-stat:hover{background:rgba(255,255,255,.32)}
.dk-dashboard .dk-areas-grid{gap:0;border:0;border-top:1px solid rgba(23,34,29,.18);border-bottom:1px solid rgba(23,34,29,.18);background:transparent}
.dk-dashboard .dk-area-card{min-height:260px;padding:28px 28px 28px 0;border-right:1px solid rgba(23,34,29,.14);background:transparent}
.dk-dashboard .dk-area-card:not(:first-child){padding-left:28px}
.dk-dashboard .dk-area-card:last-child{border-right:0}
.dk-dashboard .dk-area-card:hover{background:rgba(255,255,255,.32)}
.dk-dashboard .dk-area-bottom h3{font-size:clamp(29px,2.5vw,38px)}
.dk-dashboard .dk-footer{border-top:1px solid rgba(23,34,29,.18)}
@media(max-width:900px){
 .dk-dashboard{padding-inline:24px}
 .dk-dashboard .dk-hero{min-height:560px}
 .dk-dashboard .dk-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .dk-dashboard .dk-stat:nth-child(2){border-right:0}
 .dk-dashboard .dk-stat:nth-child(n+3){border-top:1px solid rgba(23,34,29,.14)}
 .dk-dashboard .dk-areas-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .dk-dashboard .dk-area-card:nth-child(2){border-right:0}
 .dk-dashboard .dk-area-card:nth-child(n+3){border-top:1px solid rgba(23,34,29,.14)}
}
@media(max-width:720px){
 .dk-dashboard{padding:18px 16px 52px}
 .dk-dashboard .dk-hero{min-height:0}
 .dk-dashboard .dk-hero-copy{padding:34px 24px 22px}
 .dk-dashboard .dk-hero h1{font-size:clamp(50px,12vw,72px)}
 .dk-dashboard .dk-details-grid{grid-template-columns:1fr}
 .dk-dashboard .dk-detail,.dk-dashboard .dk-detail:nth-child(2),.dk-dashboard .dk-detail:last-child{padding:20px 0;border-right:0;border-bottom:1px solid rgba(23,34,29,.12)}
 .dk-dashboard .dk-level-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .dk-dashboard .dk-level-card,.dk-dashboard .dk-level-card:not(:first-child){padding:20px 14px 20px 0}
 .dk-dashboard .dk-level-card:nth-child(2n){padding-left:14px;border-right:0}
 .dk-dashboard .dk-level-card:nth-child(n+3){border-top:1px solid rgba(23,34,29,.14)}
 .dk-dashboard .dk-stat,.dk-dashboard .dk-stat:not(:first-child){padding:20px 14px 20px 0}
 .dk-dashboard .dk-stat:nth-child(2n){padding-left:14px}
 .dk-dashboard .dk-area-card,.dk-dashboard .dk-area-card:not(:first-child){padding:22px 16px 22px 0}
 .dk-dashboard .dk-area-card:nth-child(2n){padding-left:16px}
}

/* SOFT ROUNDED SURFACES */
.dk-dashboard .dk-hero {
  border: 0;
  border-radius: 34px;
  overflow: hidden;
  box-shadow: 0 18px 48px rgba(75, 103, 79, .08);
  background: linear-gradient(125deg, #edf3e9 0%, #e4eee2 52%, #dce9dc 100%);
}
.dk-dashboard .dk-architecture::before,
.dk-dashboard .dk-architecture::after { border-color: rgba(91, 126, 99, .16); }
.dk-dashboard .dk-stats-grid,
.dk-dashboard .dk-program,
.dk-dashboard .dk-level-grid,
.dk-dashboard .dk-areas-grid,
.dk-dashboard .dk-details-grid {
  border: 0;
  border-radius: 28px;
  overflow: hidden;
  background: rgba(245, 249, 242, .72);
}
.dk-dashboard .dk-stat,
.dk-dashboard .dk-level-card,
.dk-dashboard .dk-area-card,
.dk-dashboard .dk-detail {
  border: 0;
  background: transparent;
}
.dk-dashboard .dk-stat + .dk-stat,
.dk-dashboard .dk-level-card + .dk-level-card,
.dk-dashboard .dk-area-card + .dk-area-card,
.dk-dashboard .dk-detail + .dk-detail {
  border-left: 1px solid rgba(91, 126, 99, .10);
}
.dk-dashboard .dk-level-card:hover,
.dk-dashboard .dk-area-card:hover,
.dk-dashboard .dk-stat:hover {
  background: rgba(255,255,255,.58);
}
.dk-dashboard .dk-level-line {
  border-radius: 999px;
  background: #dce8d9;
}
.dk-dashboard .dk-show-details,
.dk-dashboard .dk-secondary-button,
.dk-dashboard .dk-primary-button {
  border-radius: 999px;
}
.dk-dashboard .dk-show-details {
  padding-inline: 22px;
  background: rgba(239, 245, 235, .72);
  border: 0;
}
.dk-dashboard .dk-primary-button {
  border: 0;
  background: #64866f;
  box-shadow: 0 8px 20px rgba(76, 112, 85, .14);
}
.dk-dashboard .dk-primary-button:hover { background: #52745e; }
.dk-dashboard .dk-secondary-button {
  border: 0;
  background: #e8f0e5;
  color: #496b55;
}
.dk-dashboard .dk-slider-dot {
  border-radius: 999px;
}
.dk-dashboard .dk-arrow {
  border: 0;
  border-radius: 50%;
  background: #e9f0e6;
}
.dk-dashboard .dk-message,
.dk-dashboard .dk-empty-state {
  border: 0;
  border-radius: 24px;
  background: rgba(239,245,235,.8);
}
@media(max-width:720px) {
  .dk-dashboard .dk-hero { border-radius: 26px; }
  .dk-dashboard .dk-stats-grid,
  .dk-dashboard .dk-program,
  .dk-dashboard .dk-level-grid,
  .dk-dashboard .dk-areas-grid { border-radius: 22px; }
  .dk-dashboard .dk-stat + .dk-stat,
  .dk-dashboard .dk-level-card + .dk-level-card,
  .dk-dashboard .dk-area-card + .dk-area-card { border-left: 0; }
}

`


export default function Dashboard({ onNavigate }: DashboardProps) {
  const [programs, setPrograms] = useState<LearningProgram[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadPrograms() {
      try {
        setLoading(true)
        setError(null)
        const data = await getLearningPrograms()
        if (isMounted) setPrograms(data)
      } catch (err) {
        console.error('Ошибка загрузки учебной программы:', err)
        if (isMounted) setError('Не удалось загрузить учебную программу. Попробуй обновить страницу.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    void loadPrograms()
    return () => { isMounted = false }
  }, [])

  const totals = programs.reduce<ProgramTotals>((result, program) => {
    const levels = program.learning_levels ?? []
    result.levels += levels.length
    for (const level of levels) {
      const modules = level.learning_modules ?? []
      result.modules += modules.length
      for (const module of modules) result.topics += module.learning_topics?.length ?? 0
    }
    return result
  }, { levels: 0, modules: 0, topics: 0 })

  const stats = [
    { label: 'Учебные программы', value: programs.length, description: 'Доступно для изучения' },
    { label: 'Уровни CEFR', value: totals.levels, description: 'От A1 до C2' },
    { label: 'Учебные модули', value: totals.modules, description: 'Структура программы' },
    { label: 'Темы', value: totals.topics, description: 'Материалы обучения' },
  ]
  const currentSlide = slides[activeSlide]
  function moveSlide(direction: number) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
    setDetailsOpen(false)
  }

  return (
    <>
      <style>{styles}</style>
      <div className="dk-dashboard">
        <section className="dk-hero" aria-label="Основные направления обучения">
          <div className="dk-hero-copy">
            <span className="dk-eyebrow">{currentSlide.kicker}</span>
            <h1 key={currentSlide.id}>{currentSlide.title}<span>{currentSlide.accent}</span></h1>
            <p className="dk-hero-description">{currentSlide.description}</p>
            <button className="dk-hero-action" type="button" onClick={() => onNavigate(currentSlide.id)}>{currentSlide.action}<span>↗</span></button>
            <div className="dk-hero-note">{currentSlide.note}</div>
          </div>
          <div className="dk-hero-stage">
            <div className="dk-hero-word" aria-hidden="true">{currentSlide.label}</div>
            <div className="dk-slide-track" style={{ transform: 'translate3d(-' + (activeSlide * 100) + '%,0,0)' }}>
              {slides.map((slide) => <div className="dk-slide-panel" key={slide.id}><FeatureArtwork kind={slide.id} /></div>)}
            </div>
            <div className="dk-slider-controls">
              <div className="dk-slider-dots" aria-label="Выбор направления">
                {slides.map((slide, index) => <button key={slide.id} className={'dk-slider-dot' + (index === activeSlide ? ' active' : '')} type="button" aria-label={'Показать ' + slide.label} aria-current={index === activeSlide ? 'true' : undefined} onClick={() => { setActiveSlide(index); setDetailsOpen(false) }} />)}
              </div>
              <button className="dk-arrow" type="button" onClick={() => moveSlide(-1)} aria-label="Предыдущий слайд">←</button>
              <button className="dk-arrow" type="button" onClick={() => moveSlide(1)} aria-label="Следующий слайд">→</button>
            </div>
          </div>
        </section>

        <button className="dk-show-details" type="button" aria-expanded={detailsOpen} onClick={() => setDetailsOpen((value) => !value)}>
          <strong>{detailsOpen ? 'Скрыть возможности DENKRAUM' : 'Посмотреть, что входит в обучение'}</strong><span>{detailsOpen ? '−' : '+'}</span>
        </button>
        {detailsOpen && <div className="dk-details-grid">
          <div className="dk-detail"><small>STRUCTURE</small><strong>6 уровней CEFR</strong></div>
          <div className="dk-detail"><small>LEARNING</small><strong>Последовательная программа</strong></div>
          <div className="dk-detail"><small>PROGRESS</small><strong>Обратная связь и повторение</strong></div>
        </div>}

        <section className="dk-section">
          <div className="dk-section-heading"><div><span className="dk-eyebrow">YOUR CURRICULUM</span><h2>Твой путь <em>в английском.</em></h2><p>Последовательная программа обучения, построенная по уровням CEFR.</p></div><div className="dk-program-counter"><strong>{loading ? '—' : programs.length}</strong><span>ПРОГРАММ</span></div></div>
          {loading && <div className="dk-message"><span className="dk-loading-dot" />Загружаем учебную программу...</div>}
          {error && <div className="dk-message dk-message-error" role="alert">{error}</div>}
          {!loading && !error && programs.length === 0 && <div className="dk-empty-state"><span>✳</span><h3>Начало большого пути</h3><p>Здесь появятся доступные программы и уровни CEFR.</p></div>}
          {!loading && !error && programs.map((program) => (
            <div className="dk-program" key={program.id}>
              <div className="dk-program-title"><div><span className="dk-eyebrow">LEARNING PROGRAM</span><h3>{program.title}</h3>{program.description && <p>{program.description}</p>}</div><span className="dk-program-arrow">↗</span></div>
              {(program.learning_levels ?? []).length === 0 && <div className="dk-message">В этой программе пока нет доступных уровней.</div>}
              <div className="dk-level-grid">
                {(program.learning_levels ?? []).map((level) => {
                  const modules = level.learning_modules ?? []
                  const topicCount = modules.reduce((count, module) => count + (module.learning_topics?.length ?? 0), 0)
                  return <button type="button" className="dk-level-card" key={level.id} onClick={() => onNavigate('grammar')}>
                    <div className="dk-level-top"><span className="dk-level-open">↗</span></div>
                    <div className="dk-level-main"><span className="dk-level-cefr">{level.cefr_level}</span><h4>{level.title}</h4></div>
                    <div className="dk-level-footer"><span>{modules.length} модулей</span><span>{topicCount} тем</span></div><div className="dk-level-line" />
                  </button>
                })}
              </div>
            </div>
          ))}
          {!loading && !error && programs.length > 0 && <button className="dk-secondary-button" type="button" onClick={() => onNavigate('grammar')}>Открыть каталог обучения <span>↗</span></button>}
        </section>

        <section className="dk-section">
          <div className="dk-section-heading"><div><span className="dk-eyebrow">AT A GLANCE</span><h2>DENKRAUM <em>в цифрах.</em></h2></div><span className="dk-section-note">LEARNING OVERVIEW</span></div>
          <div className="dk-stats-grid">{stats.map((stat) => <article className="dk-stat" key={stat.label}><div className="dk-stat-top"><span className="dk-stat-decoration">✳</span></div><div className="dk-stat-value">{loading ? <span className="dk-skeleton" /> : stat.value}</div><h3>{stat.label}</h3><p>{stat.description}</p></article>)}</div>
        </section>

        <section className="dk-section">
          <div className="dk-section-heading"><div><span className="dk-eyebrow">EXPLORE DENKRAUM</span><h2>Выбери своё <em>направление.</em></h2><p>Все инструменты для комплексного развития английского языка.</p></div></div>
          <div className="dk-areas-grid">{learningAreas.map((area) => <button type="button" className="dk-area-card" key={area.id} onClick={() => onNavigate(area.id)}>
            <div className="dk-area-top"><span className="dk-area-symbol">{area.symbol}</span></div>
            <div className="dk-area-bottom"><span className="dk-area-subtitle">{area.subtitle}</span><h3>{area.title}</h3><p>{area.description}</p></div>
          </button>)}</div>
        </section>

        <footer className="dk-footer"><span>DENKRAUM © 2026</span><span>LANGUAGE · CULTURE · KNOWLEDGE</span><span>{totals.topics} TOPICS IN CURRICULUM</span></footer>
      </div>
    </>
  )
}
