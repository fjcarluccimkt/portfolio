import { useState, useEffect, useRef } from "react";
import "./styles.css";
import { STR } from "./translations";
import { POSTS } from "./posts";
import imgLogoAnterior from './assets/logo-anterior.webp';
import imgLogoRedisenio from './assets/logo-redisenio.webp';
import imgAvatar from './assets/avatar.webp';
import imgCaseCarlucci from './assets/case-carlucci.webp';
import imgCaseBatech from './assets/case-batech.webp';
import imgCasePromptday from './assets/case-promptday.webp';
import serpVideo from './assets/serp-carlucci.mp4';
import contenido1 from './assets/contenido-1.mp4';
import contenido2 from './assets/contenido-2.mp4';
import fachadaAntes from './assets/fachada-antes.webp';
import fachadaDespues from './assets/fachada-despues.webp';
import imgPomelli from './assets/pomelli-carrusel.webp';
import imgCasePdv from './assets/case-puntdevista.webp';
import imgPdvTienda from './assets/pdv-tienda.webp';
import imgPdvRender from './assets/pdv-render.webp';
import imgPdvVerde from './assets/pdv-verde.webp';

const AutoVideo = (props) => {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} autoPlay loop muted playsInline preload="metadata" {...props} />;
};

// Formato inline seguro: **negrita** y [texto](url). Sin dangerouslySetInnerHTML.
function inlineMd(text, keyPrefix) {
  const nodes = [];
  let rest = text;
  let i = 0;
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((https?:\/\/[^\s)]+)\)/;
  let m;
  while ((m = re.exec(rest))) {
    if (m.index > 0) nodes.push(rest.slice(0, m.index));
    if (m[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-b${i}`}>{m[1]}</strong>);
    } else {
      nodes.push(<a key={`${keyPrefix}-a${i}`} href={m[3]} target="_blank" rel="noreferrer">{m[2]}</a>);
    }
    rest = rest.slice(m.index + m[0].length);
    i++;
  }
  if (rest) nodes.push(rest);
  return nodes;
}

function Markdown({ text }) {
  const lines = text.split("\n");
  const blocks = [];
  let list = null;
  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (line.startsWith("- ")) {
      if (!list) list = [];
      list.push(<li key={`li${idx}`}>{inlineMd(line.slice(2), `li${idx}`)}</li>);
      return;
    }
    if (list) { blocks.push(<ul key={`ul${idx}`}>{list}</ul>); list = null; }
    if (!line) return;
    if (line.startsWith("### ")) blocks.push(<h3 key={idx}>{inlineMd(line.slice(4), `h${idx}`)}</h3>);
    else if (line.startsWith("## ")) blocks.push(<h2 key={idx}>{inlineMd(line.slice(3), `h${idx}`)}</h2>);
    else blocks.push(<p key={idx}>{inlineMd(line, `p${idx}`)}</p>);
  });
  if (list) blocks.push(<ul key="ul-last">{list}</ul>);
  return <>{blocks}</>;
}

function fmtDate(iso, lang) {
  try {
    return new Date(iso + "T00:00:00").toLocaleDateString(lang === "en" ? "en-US" : "es-ES", { year: "numeric", month: "long", day: "numeric" });
  } catch { return iso; }
}

function BlogPost({ post, lang, t, onOpen, onBack }) {
  const c = post[lang];
  return (
    <div className="case-page">
      <div className="case-hero c-blog">
        <div className="case-hero-inner">
          <h1>{c.title}</h1>
          <p className="case-hero-desc">{fmtDate(post.date, lang)}, {c.readingTime}</p>
        </div>
      </div>
      <div className="case-content">
        <article className="post-body">
          <Markdown text={c.body} />
        </article>
        <p>
          <button type="button" className="post-back" onClick={onBack}>{t.blog.back}</button>
        </p>
      </div>
    </div>
  );
}

function NavBar({ onGoHome, t, lang, setLang }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const goHomeAndClose = () => { onGoHome(); close(); };

  return (
    <nav>
      <button type="button" className="nav-brand" onClick={goHomeAndClose}>Francisco Carlucci</button>

      <div className="lang-toggle nav-lang-mobile" role="group" aria-label="Idioma / Language">
        <button type="button" className={lang === "es" ? "active" : ""} aria-pressed={lang === "es"} onClick={() => setLang("es")}>ES</button>
        <button type="button" className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      </div>

      <button type="button" className="nav-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen(v => !v)}>
        <span className={`nav-toggle-bar${open ? " o" : ""}`}/>
        <span className={`nav-toggle-bar${open ? " o" : ""}`}/>
        <span className={`nav-toggle-bar${open ? " o" : ""}`}/>
      </button>

      <ul id="nav-menu" className={`nav-links${open ? " open" : ""}`}>
        <li><a href="#sobre-mi" onClick={goHomeAndClose}>{t.nav.about}</a></li>
        <li><a href="#portfolio" onClick={goHomeAndClose}>{t.nav.cases}</a></li>
        <li><a href="#blog" onClick={goHomeAndClose}>{t.nav.blog}</a></li>
        <li><a href="#contacto" onClick={goHomeAndClose}>{t.nav.contact}</a></li>
        <li className="nav-lang-desktop">
          <div className="lang-toggle" role="group" aria-label="Idioma / Language">
            <button type="button" className={lang === "es" ? "active" : ""} aria-pressed={lang === "es"} onClick={() => setLang("es")}>ES</button>
            <button type="button" className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          </div>
        </li>
      </ul>

      {open && <button type="button" className="nav-overlay" aria-label="Cerrar menú" onClick={close}/>}
    </nav>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 Francisco Carlucci</p>
      <a href="mailto:fjcarlucci.mkt@gmail.com">fjcarlucci.mkt@gmail.com</a>
    </footer>
  );
}

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function AiAnswerDemo({ d }) {
  const reduce = prefersReducedMotion();
  const [typed, setTyped] = useState(reduce ? d.question.length : 0);
  const [stage, setStage] = useState(reduce ? 4 : 0);
  const [started, setStarted] = useState(false);
  const boxRef = useRef(null);
  useEffect(() => {
    if (reduce || !boxRef.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, [reduce]);
  useEffect(() => {
    if (reduce || !started) return;
    setTyped(0); setStage(0);
    const timers = [];
    let i = 0;
    const type = () => {
      i += 1; setTyped(i);
      if (i < d.question.length) timers.push(setTimeout(type, 28));
      else {
        timers.push(setTimeout(() => setStage(1), 250));
        timers.push(setTimeout(() => setStage(2), 1300));
        timers.push(setTimeout(() => setStage(3), 2100));
        timers.push(setTimeout(() => setStage(4), 2700));
      }
    };
    timers.push(setTimeout(type, 400));
    return () => timers.forEach(clearTimeout);
  }, [d, reduce, started]);
  return (
    <figure className="ai-demo" aria-label={d.aria} ref={boxRef}>
      <div className="ai-demo-label">{d.label}</div>
      <div className="ai-demo-q">{d.question.slice(0, typed)}{stage === 0 && <span className="ai-demo-caret" aria-hidden="true"/>}</div>
      <div className="ai-demo-a">
        {stage === 1 && <div className="ai-demo-dots" aria-hidden="true"><span/><span/><span/></div>}
        {d.lines.map((l, k) => <p key={k} className={"ai-demo-line" + (stage >= 2 + k ? " on" : "")} style={{display: stage >= 2 ? "block" : "none"}}>{l}</p>)}
      </div>
      <div className="ai-demo-src-label">{d.sourcesLabel}</div>
      <div className="ai-demo-srcs">
        {d.sources.map((src, k) => <span key={k} className={"ai-demo-src" + (k === 0 ? " hit" : "") + (stage >= 3 ? " on" : "")} style={{transitionDelay: stage >= 3 ? `${k * 120}ms` : "0ms"}}>{src}</span>)}
      </div>
      <figcaption className={"ai-demo-note" + (stage >= 4 ? " on" : "")}>{d.note}</figcaption>
    </figure>
  );
}

function CountUp({ value, locale }) {
  const ref = useRef(null);
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/s);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!m || prefersReducedMotion() || !ref.current) { setShown(value); return; }
    const [, pre, tok, post] = m;
    const dec = locale === "es" ? "," : ".";
    const grp = locale === "es" ? "." : ",";
    const parts = tok.split(dec);
    const decimals = parts.length > 1 ? parts[1].length : 0;
    const grouped = parts[0].includes(grp);
    const target = parseFloat(parts[0].split(grp).join("") + (decimals ? "." + parts[1] : ""));
    const fmt = (n) => {
      let [a, b] = n.toFixed(decimals).split(".");
      if (grouped) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, grp);
      return pre + a + (b ? dec + b : "") + post;
    };
    setShown(fmt(0));
    let raf, start;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / 1400);
        setShown(fmt(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step); else setShown(value);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, locale]);
  return <span ref={ref} aria-label={value}><span aria-hidden="true">{shown}</span></span>;
}

function CaseCarlucci({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero c-carlucci">
        <div className="case-hero-inner has-demo">
          <div>
          <h1>{t.h1}</h1>
          <p className="case-hero-desc">{t.desc}</p>
          <div className="case-hero-meta">
            {t.meta.map((m, i) => (
              <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
            ))}
          </div>
          </div>
          <AiAnswerDemo d={t.demo}/>
        </div>
      </div>
      <div className="case-content">
        <div className="cs-section">
          <h2>{t.contextTitle}</h2>
          <p>{t.contextP}</p>
          <div className="problems-grid">
            {t.problems.map((p, i) => (
              <div className="problem-item" key={i}><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.goalsTitle}</h2>
          <div className="goals-grid">
            {t.goals.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.processTitle}</h2>
          <div className="process-step"><div className="step-num">1</div><div className="step-body"><h3>{t.step1T}</h3><p>{t.step1P}</p></div></div>
          <div className="logo-compare">
            <div className="logo-box marca"><div className="logo-box-label">{t.logoBefore}</div><img src={imgLogoAnterior} loading="lazy" decoding="async" width="1470" height="426" alt="Logo anterior Inmobiliaria Carlucci"/></div>
            <div className="logo-box marca"><div className="logo-box-label">{t.logoAfter}</div><img src={imgLogoRedisenio} loading="lazy" decoding="async" width="856" height="322" alt="Carlucci Propiedades logo"/></div>
          </div>
          <div className="logo-compare">
            <div className="logo-box"><div className="logo-box-label">{t.officeBefore}</div><img src={fachadaAntes} loading="lazy" decoding="async" width="800" height="600" alt="Fachada anterior de Inmobiliaria Carlucci"/></div>
            <div className="logo-box"><div className="logo-box-label">{t.officeAfter}</div><img src={fachadaDespues} loading="lazy" decoding="async" width="800" height="600" alt="Fachada renovada de Carlucci Propiedades"/></div>
          </div>
          <div className="process-step"><div className="step-num">2</div><div className="step-body"><h3>{t.step2T}</h3><p>{t.step2P}</p></div></div>
          <div className="process-step"><div className="step-num">3</div><div className="step-body"><h3>{t.step3T}</h3><p>{t.step3P}</p></div></div>
          <div className="actions-grid">
            {t.actions.map((a,i)=>(
              <div className="action-item" key={i}>{a}</div>
            ))}
          </div>
          <div className="process-step"><div className="step-num">4</div><div className="step-body"><h3>{t.step4T}</h3><p>{t.step4P}</p></div></div>
          <div className="video-block">
            <div className="video-label">{t.contentLabel}</div>
            <div className="video-pair">
              <AutoVideo src={contenido1} width="368" height="660" aria-label={t.contentCaption}/>
              <AutoVideo src={contenido2} width="296" height="526" aria-label={t.contentCaption}/>
            </div>
            <p className="video-caption">{t.contentCaption}</p>
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.resultsTitle}</h2>
          <div className="results-grid results-grid-3">
            {t.results.map((r,i)=>(
              <div className="result-card" key={i}><div className="result-num"><CountUp value={r.num} locale={t.locale}/></div><div className="result-label">{r.l}</div></div>
            ))}
          </div>
          <div className="video-block">
            <div className="video-label">{t.serpLabel}</div>
            <AutoVideo src={serpVideo} width="768" height="432" aria-label={t.serpCaption}/>
            <p className="video-caption">{t.serpCaption}</p>
          </div>
          <div className="final-statement quiet">
            <h3>{t.proofT}</h3>
            <p>{t.proofP}</p>
          </div>
          <div className="final-statement">
            <h3>{t.finalT}</h3>
            <p>{t.finalP}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseSkills({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero c-skills">
        <div className="case-hero-inner">
          <h1>{t.h1}</h1>
          <p className="case-hero-desc">{t.desc}</p>
          <div className="case-hero-meta">
            {t.meta.map((m, i) => (
              <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="case-content">
        <div className="cs-section">
          <h2>{t.contextTitle}</h2>
          <p>{t.contextP}</p>
          <div className="problems-grid">
            {t.problems.map((p, i) => (
              <div className="problem-item" key={i}><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.principlesTitle}</h2>
          <div className="goals-grid">
            {t.principles.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.anatomyTitle}</h2>
          <p>{t.anatomyP}</p>
          <div className="anat">
            <pre className="anat-code"><code><span className="k">---</span>{"\n"}<span className="k">name:</span> carlucci-radar-mercado{"\n"}<span className="k">description:</span> Releva las noticias semanales del mercado inmobiliario argentino y las traduce a ideas de contenido locales para Carlucci Propiedades.<span className="m">1</span>{"\n"}<span className="k">---</span>{"\n\n"}<span className="h">## Filtro</span><span className="m">2</span>{"\n"}Una noticia entra solo si podés contestar «¿qué cambia para alguien que vive o quiere vivir en Zona Oeste?».{"\n\n"}<span className="h">## Entrega</span><span className="m">3</span>{"\n"}De 3 a 5 noticias, cada una con titular propio, fuente con link y fecha, ángulo local y formato sugerido.{"\n\n"}<span className="h">## Investigación</span><span className="m">4</span>{"\n"}Usá varias búsquedas separadas, abrí las notas que vas a citar y priorizá fuentes oficiales y medios reconocidos.</code></pre>
            <ol className="anat-notes">
              {t.anatomyNotes.map((n,i)=>(<li key={i}><div><h3>{n.t}</h3><p>{n.d}</p></div></li>))}
            </ol>
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.pipelineTitle}</h2>
          <div className="pipe">
            {t.pipeline.map((st,i)=>(
              <div className="pipe-stage" key={i}>
                <div className="pipe-name"><span>{i+1}</span>{st.stage}</div>
                <div className="pipe-skills">
                  {st.skills.map((sk,k)=>(<div className="pipe-skill" key={k}><h3>{sk.n}<small>{sk.b}</small></h3><p>{sk.d}</p></div>))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.resultsTitle}</h2>
          <div className="results-grid results-grid-3">
            {t.results.map((r,i)=>(
              <div className="result-card" key={i}><div className="result-num"><CountUp value={r.num} locale={t.locale}/></div><div className="result-label">{r.l}</div></div>
            ))}
          </div>
          <div className="final-statement">
            <h3>{t.finalT}</h3>
            <p>{t.finalP}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CasePuntDeVista({ t }) {
  const pieces = [imgPdvTienda, imgPdvRender, imgPdvVerde];
  return (
    <div className="case-page">
      <div className="case-hero c-puntdevista">
        <div className="case-hero-inner has-demo">
          <div>
            <h1>{t.h1}</h1>
            <p className="case-hero-desc">{t.desc}</p>
            <div className="case-hero-meta">
              {t.meta.map((m, i) => (
                <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
              ))}
            </div>
          </div>
          <figure className="swap">
            <figcaption>{t.swap.label}</figcaption>
            <div className="swap-before"><span>{t.swap.before}</span><s className="rotulo">{t.swap.from}</s></div>
            <div className="swap-after"><span>{t.swap.after}</span><strong className="rotulo">{t.swap.to}</strong><p>{t.swap.plus}</p></div>
          </figure>
        </div>
      </div>
      <div className="case-content">
        <div className="cs-section">
          <h2>{t.contextTitle}</h2>
          <p>{t.contextP}</p>
          <div className="problems-grid">
            {t.problems.map((p, i) => (<div className="problem-item" key={i}><span className="problem-text">{p}</span></div>))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.planTitle}</h2>
          <p>{t.planP}</p>
          <div className="phases-grid">
            {t.audiences.map((a, i) => (
              <div className={`phase-card ph${i+1}`} key={i}><div className="phase-title">{a.t}</div><div className="phase-items">{a.d}</div></div>
            ))}
          </div>
          <div className="idea">
            <p className="rotulo">{t.idea}</p>
            <p>{t.ideaP}</p>
          </div>
          <div className="goals-grid">
            {t.pillars.map((g, i) => (<div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.runTitle}</h2>
          {t.steps.map((s, i) => (
            <div className="process-step" key={i}><div className="step-num">{i+1}</div><div className="step-body"><h3>{s.t}</h3><p>{s.p}</p></div></div>
          ))}
          <div className="pieces">
            {pieces.map((src, i) => (
              <figure key={i}><img src={src} alt={t.pieces[i].alt} width="720" height="900" loading="lazy" decoding="async"/><figcaption>{t.pieces[i].c}</figcaption></figure>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.resultsTitle}</h2>
          <div className="results-grid">
            {t.results.map((r, i) => (<div className="result-card" key={i}><div className="result-num">{r.num}</div><div className="result-label">{r.l}</div></div>))}
          </div>
          <div className="final-statement quiet"><h3>{t.pendingT}</h3><p>{t.pendingP}</p></div>
          <div className="final-statement"><h3>{t.finalT}</h3><p>{t.finalP}</p></div>
        </div>
      </div>
    </div>
  );
}

function CaseCopywriting({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero c-copywriting">
        <div className="case-hero-inner">
          <h1>{t.h1}</h1>
          <p className="case-hero-desc">{t.desc}</p>
          <div className="case-hero-meta">
            {t.meta.map((m, i) => (
              <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="case-content">
        <div className="cs-section">
          <h2>{t.contextTitle}</h2>
          <p>{t.contextP}</p>
          <div className="problems-grid">
            {t.challenges.map((p, i) => (
              <div className="problem-item" key={i}><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.methodTitle}</h2>
          <div className="goals-grid">
            {t.method.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.brandsTitle}</h2>
          <div className="goals-grid">
            {t.brands.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.samplesTitle}</h2>
          <div className="samples-grid">
            {t.samples.map((s,i)=>(
              <figure className="sample" key={i}><blockquote className="rotulo">{s.quote}</blockquote><figcaption>{s.brand}</figcaption></figure>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <div className="final-statement">
            <h3>{t.featTitle}</h3>
            <p>{t.featP}</p>
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.resultsTitle}</h2>
          <div className="results-grid">
            {t.results.map((r,i)=>(
              <div className="result-card" key={i}><div className="result-num">{r.num}</div><div className="result-label">{r.l}</div></div>
            ))}
          </div>
          <div className="video-block">
            <div className="video-label">{t.embedLabel}</div>
            <a className="embed" href="https://www.linkedin.com/feed/update/urn:li:activity:7394707279264018432" target="_blank" rel="noreferrer">
              <img src={imgPomelli} alt="Carrusel POMELLI en LinkedIn" width="662" height="854" loading="lazy" decoding="async"/>
              <div>
                <div className="embed-title">{t.embedTitle}</div>
                <div>{t.embedDesc}</div>
                <div className="embed-cta">{t.embedCta}</div>
              </div>
            </a>
          </div>
          <div className="final-statement">
            <h3>{t.finalT}</h3>
            <p>{t.finalP}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseBatech({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero c-batech">
        <div className="case-hero-inner">
          <div className="academic-badge">{t.badge}</div>
          <h1>{t.h1}</h1>
          <p className="case-hero-desc">{t.desc}</p>
          <div className="case-hero-meta">
            {t.meta.map((m, i) => (
              <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="case-content">
        <div className="cs-section">
          <h2>{t.brandTitle}</h2>
          <p>{t.brandP}</p>
          <div className="problems-grid">
            {t.problems.map((p,i)=>(
              <div className="problem-item" key={i}><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.goalsTitle}</h2>
          <div className="goals-grid">
            {t.goals.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.phasesTitle}</h2>
          <div className="phases-grid">
            {t.phases.map((ph,i)=>(
              <div className={`phase-card ph${i+1}`} key={i}>
                <div className="phase-num">{ph.num}</div>
                <div className="phase-title">{ph.title}</div>
                <div className="phase-months">{ph.months}</div>
                <div className="phase-items">{ph.items}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.contentTitle}</h2>
          <p>{t.contentP}</p>
          <div className="pillars-grid">
            {t.pillars.map((p,i)=>(
              <div className="pilar-card" key={i}><div className="pilar-type">{p.tipo}</div><div className="pilar-title">{p.t}</div><div className="pilar-msg">{p.m}</div></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.toolsTitle}</h2>
          <p>{t.toolsP}</p>
          <div className="tools-grid">
            {t.tools.map((tl,i)=>(
              <div className="tool-item" key={i}><div className="tool-name">{tl.n}</div><div className="tool-use">{tl.u}</div></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.projTitle}</h2>
          <div className="results-grid">
            {t.projections.map((r,i)=>(
              <div className="result-card" key={i}><div className="result-num">{r.num}</div><div className="result-label">{r.l}</div></div>
            ))}
          </div>
          <div className="final-statement">
            <h3>{t.finalT}</h3>
            <p>{t.finalP}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CasePromptDay({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero c-promptday">
        <div className="case-hero-inner">
          <h1>{t.h1}</h1>
          <p className="case-hero-desc">{t.desc}</p>
          <div className="case-hero-meta">
            {t.meta.map((m, i) => (
              <div className="case-meta-item" key={i}><div className="case-meta-label">{m.label}</div><div className="case-meta-value">{m.value}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="case-content">

        <div className="cs-section">
          <h2>{t.projectTitle}</h2>
          <p>{t.projectP1}</p>
          <p>{t.projectP2}</p>
          <div className="video-block">
            <div className="video-label">{t.videoLabel}</div>
            <div className="video-frame">
              <iframe
                src="https://www.youtube.com/embed/MnpqZdhT6lk?si=My4FxhACZvxgrAPH"
                title="AI PrompT Day 2026 Barcelona"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.producedTitle}</h2>
          <p>{t.producedP}</p>
          <div className="goals-grid">
            {t.channels.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.editorialTitle}</h2>
          <div className="goals-grid">
            {t.editorial.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>

        <div className="final-statement">
          <h3>{t.finalT}</h3>
          <p>{t.finalP}</p>
        </div>

      </div>
    </div>
  );
}

export default function Portfolio() {
  const CASE_IDS = ["carlucci", "puntdevista", "skills", "batech", "promptday", "copywriting"];
  const CASE_ALIASES = { carluccigeo: "carlucci" };
  const POST_SLUGS = POSTS.map(p => p.slug);
  const routeFromHash = () => {
    const h = window.location.hash.replace(/^#\/?/, "");
    if (CASE_ALIASES[h]) return CASE_ALIASES[h];
    if (CASE_IDS.includes(h)) return h;
    const bm = h.match(/^blog\/(.+)$/);
    if (bm && POST_SLUGS.includes(bm[1])) return "post:" + bm[1];
    return "home";
  };
  const [page, setPage] = useState(() => (typeof window === "undefined" ? "home" : routeFromHash()));
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "en" ? "en" : "es"; } catch { return "es"; }
  });

  const t = STR[lang];

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  useEffect(() => {
    const onHash = () => setPage(routeFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const cur = window.location.hash.replace(/^#\/?/, "");
    const target = page.startsWith("post:") ? "blog/" + page.slice(5) : page;
    if (page !== "home") {
      if (cur !== target) history.pushState(null, "", "#/" + target);
    } else if (CASE_IDS.includes(cur) || cur.startsWith("blog/")) {
      history.pushState(null, "", window.location.pathname);
    }
  }, [page]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* modo privado */ }
  }, [lang]);

  useEffect(() => {
    const base = "Francisco Carlucci · Digital Content Strategist";
    const caseTitles = { carlucci: t.caseCarlucci.h1, puntdevista: t.casePuntDeVista.h1, skills: t.caseSkills.h1, batech: t.caseBatech.h1, promptday: t.casePromptday.h1, copywriting: t.caseCopywriting.h1 };
    let title = base;
    if (page.startsWith("post:")) {
      const p = POSTS.find(x => x.slug === page.slice(5));
      if (p) title = `${p[lang].title} · Francisco Carlucci`;
    } else if (caseTitles[page]) {
      title = `${caseTitles[page]} · Francisco Carlucci`;
    }
    document.title = title;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.meta.description);
  }, [page, lang, t]);

  const goHome = () => setPage("home");

  const caseVisuals = {
    carlucci: <img src={imgCaseCarlucci} alt="Local de Carlucci Propiedades" width="900" height="675" loading="lazy" decoding="async"/>,
    puntdevista: <img src={imgCasePdv} alt="Baño reformado por Punt de Vista en Terrassa" width="900" height="675" loading="lazy" decoding="async"/>,
    skills: <div className="case-quote tile rotulo">{t.caseSkills.pipeline.map(st => <span key={st.stage}>{st.stage}</span>)}</div>,
    promptday: <img src={imgCasePromptday} alt="AI PrompT Day 2026 Barcelona" width="900" height="675" loading="lazy" decoding="async"/>,
    batech: <img src={imgCaseBatech} alt="BATECH" width="900" height="675" loading="lazy" decoding="async"/>,
    copywriting: <div className="case-quote rotulo" lang="es">{t.caseCopywriting.samples[1].quote}</div>,
  };
  const caseLayout = { carlucci: " wide", puntdevista: "", skills: "", promptday: "", batech: "", copywriting: " wide flip" };
  const cases = ["carlucci", "puntdevista", "skills", "promptday", "batech", "copywriting"].map((id) => ({ id, ...t.portfolio.cases[id] }));

  const navProps = { onGoHome: goHome, t, lang, setLang };

  if (page === "carlucci") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseCarlucci t={t.caseCarlucci}/></main><Footer/></>);
  if (page === "puntdevista") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CasePuntDeVista t={t.casePuntDeVista}/></main><Footer/></>);
  if (page === "skills") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseSkills t={t.caseSkills}/></main><Footer/></>);
  if (page === "copywriting") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseCopywriting t={t.caseCopywriting}/></main><Footer/></>);
  if (page === "batech") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseBatech t={t.caseBatech}/></main><Footer/></>);
  if (page === "promptday") return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CasePromptDay t={t.casePromptday}/></main><Footer/></>);
  if (page.startsWith("post:")) {
    const post = POSTS.find(x => x.slug === page.slice(5));
    if (post) return (<><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><BlogPost post={post} lang={lang} t={t} onBack={() => setPage("home")}/></main><Footer/></>);
  }

  return (
    <>
      <a href="#contenido" className="skip-link">{t.skip}</a>
      <NavBar {...navProps}/>
      <main id="contenido" tabIndex={-1}>
      <div className="hero">
        <div className="hero-sign">
          <div className="hero-fit">
            <h1 aria-label={`${t.hero.hello} ${t.hero.im} Francisco Carlucci`}>
              {[`${t.hero.hello} ${t.hero.im}`, "Francisco", "Carlucci"].map((line, i) => (
                <span key={line} aria-hidden="true" style={{ fontStretch: t.hero.widths[i] }}>{line}</span>
              ))}
            </h1>
          </div>
          <p className="hero-desc">{t.hero.desc}</p>
          <div className="hero-ctas">
            <a href="#portfolio" className="btn btn-solid">{t.hero.ctaCases}</a>
            <a href="mailto:fjcarlucci.mkt@gmail.com" className="btn btn-line">{t.hero.ctaWrite}</a>
          </div>
        </div>
        <div className="hero-window">
          <div className="hero-plate"><p>{t.hero.badge}</p></div>
          <img src={imgAvatar} alt="Francisco Carlucci" fetchpriority="high" decoding="async" width="395" height="560"/>
        </div>
      </div>
      <div className="stack">
        <strong>{t.hero.aiStack}</strong>
        <ul>
          {["ChatGPT","Gemini","Claude","Copilot","Firefly","Suno","Eleven Labs","HeyGen"].map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      </div>

      <section id="portfolio">
        <div className="section-inner">
          <h2 className="section-title">{t.portfolio.titlePre}{t.portfolio.titleEm}</h2>
          <div className="cases-grid">
            {cases.map((c) => (
              <article className={`case-card c-${c.id}${caseLayout[c.id]}`} key={c.id} onClick={() => setPage(c.id)}>
                <div className="case-visual">{caseVisuals[c.id]}</div>
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <p className="case-tag">{c.tag.split(" · ").join(", ")}</p>
                  <p>{c.desc}</p>
                  <div className="case-metrics">
                    {c.metrics.map((m,j)=>(
                      <div key={j}><div className="metric-num">{m.num}</div><div className="metric-label">{m.l}</div></div>
                    ))}
                  </div>
                  <button type="button" className="case-link" aria-label={`${t.portfolio.readCaseAria}: ${c.title}`} onClick={(e) => { e.stopPropagation(); setPage(c.id); }}>{t.portfolio.readCase}</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="linkedin-section">
        <div className="section-inner">
          <h2 className="section-title">{t.linkedin.titlePre}{t.linkedin.titleEm}</h2>
          <div className="linkedin-grid">
            <article className="linkedin-card">
              <div className="li-visual"><img src={imgPomelli} alt="" width="662" height="854" loading="lazy" decoding="async"/></div>
              <div>
                <h3>{t.linkedin.cards[0].title}</h3>
                <p>{t.linkedin.cards[0].desc}</p>
                <a href="https://www.linkedin.com/feed/update/urn:li:activity:7394707279264018432" target="_blank" rel="noreferrer" className="li-link">{t.linkedin.viewPost}</a>
              </div>
            </article>
            <article className="linkedin-card">
              <div className="li-visual rotulo" aria-hidden="true" lang="es">{t.caseCopywriting.samples[2].quote.split(". ")[0]}.</div>
              <div>
                <h3>{t.linkedin.cards[1].title}</h3>
                <p>{t.linkedin.cards[1].desc}</p>
                <a href="https://www.linkedin.com/posts/franciscocarlucci_ia-tecnologaeda-vaednculoshumanos-ugcPost-7369285686132219905-jf4a" target="_blank" rel="noreferrer" className="li-link">{t.linkedin.viewPost}</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="blog">
        <div className="section-inner">
          <h2 className="section-title">{t.blog.titlePre}{t.blog.titleEm}</h2>
          <p className="section-intro">{t.blog.intro}</p>
          {POSTS.length === 0 ? (
            <p className="section-intro">{t.blog.empty}</p>
          ) : (
            <div className="blog-list">
              {[...POSTS].sort((a,b) => b.date.localeCompare(a.date)).map((post) => {
                const c = post[lang];
                return (
                  <button type="button" className="blog-card" key={post.slug} onClick={() => setPage("post:" + post.slug)} aria-label={`${t.blog.readMore}: ${c.title}`}>
                    <div className="blog-meta">{fmtDate(post.date, lang)}</div>
                    <h3>{c.title}</h3>
                    <div><p>{c.excerpt}</p><span className="blog-readmore">{t.blog.readMore}</span></div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section id="sobre-mi" className="about-section">
        <div className="section-inner">
          <h2 className="section-title">{t.about.titlePre} {t.about.titleEm}</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <p className="skills-list">{t.about.skills.join(", ")}</p>
            </div>
            <div>
              <h3 className="timeline-title">{t.about.timelineTitle}</h3>
              <ol className="timeline">
                {t.about.timeline.map((item,i)=>(
                  <li key={i}><div className="tl-year">{item.y}</div><div><div className="tl-title">{item.t}</div><div className="tl-sub">{item.s}</div></div></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="contact-section">
        <div className="section-inner">
          <h2 className="section-title">{t.contact.title}</h2>
          <p>{t.contact.desc}</p>
          <div className="contact-links">
            <a href="mailto:fjcarlucci.mkt@gmail.com" className="btn btn-solid" aria-label={t.contact.ariaEmail}>fjcarlucci.mkt@gmail.com</a>
            <a href="https://www.linkedin.com/in/franciscocarlucci" target="_blank" rel="noreferrer" className="btn btn-line" aria-label={t.contact.ariaLinkedin}>LinkedIn</a>
            <a href="/cv-francisco-carlucci.pdf" download="CV-Francisco-Carlucci.pdf" className="btn btn-line" aria-label={t.contact.ariaCv}>{t.contact.cv}</a>
          </div>
        </div>
      </section>
      </main>

      <Footer/>
    </>
  );
}
