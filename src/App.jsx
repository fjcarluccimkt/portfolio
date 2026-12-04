import { useState, useEffect, useRef } from "react";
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
import imgGscCarlucci from './assets/gsc-carlucci.webp';
import imgPomelli from './assets/pomelli-carrusel.webp';

const styles = `

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }
  ::selection { background: #C13483; color: #fff; }
  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: #F8F8F8; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #E05453, #C13483, #7A2CA4, #44319A); border-radius: 8px; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }

  body {
    font-family: 'Nunito', sans-serif;
    background: #F8F8F8;
    color: #1A1A2E;
    overflow-x: hidden;
  }


  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 1.25rem 3rem;
    background: rgba(0,0,0,0.25);
    
    border-bottom: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(12px);
    transition: box-shadow 0.3s;
  }
  .nav-brand { font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.95rem; letter-spacing: 0.02em; line-height: 1.15; color: #ffffff; cursor: pointer; }
  .nav-brand span { color: #ffffff; }
  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a { font-size: 0.875rem; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; transition: color 0.2s; cursor: pointer; position: relative; }
  .nav-links a::after { content: ''; position: absolute; left: 0; bottom: -4px; width: 0; height: 2px; background: linear-gradient(90deg, #FFD9A0, #FFB4C6); border-radius: 2px; transition: width 0.25s cubic-bezier(0.22,1,0.36,1); }
  .nav-links a:hover { color: #ffffff; }
  .lang-toggle { display: flex; gap: 2px; background: rgba(255,255,255,0.12); border-radius: 999px; padding: 3px; }
  .lang-toggle button { border: 0; background: transparent; color: rgba(255,255,255,0.7); font-size: 0.75rem; font-weight: 700; padding: 0.25rem 0.6rem; border-radius: 999px; cursor: pointer; transition: all 0.2s; font-family: inherit; }
  .lang-toggle button:hover { color: #fff; }
  .lang-toggle button.active { background: #fff; color: #C13483; }
  button.case-link { background: none; border: 0; padding: 0; font: inherit; text-align: left; cursor: pointer; }
  button.case-link:focus-visible, .lang-toggle button:focus-visible { outline: 2px solid #E05453; outline-offset: 3px; border-radius: 4px; }
  .nav-links a:hover::after { width: 100%; }
  .nav-toggle { display: none; flex-direction: column; justify-content: center; gap: 5px; width: 44px; height: 44px; background: none; border: 0; cursor: pointer; padding: 0; z-index: 120; }
  .nav-toggle-bar { display: block; width: 24px; height: 2px; background: #fff; border-radius: 2px; margin: 0 auto; transition: transform 0.3s, opacity 0.2s; }
  .nav-toggle-bar.o:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .nav-toggle-bar.o:nth-child(2) { opacity: 0; }
  .nav-toggle-bar.o:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  .nav-toggle:focus-visible { outline: 2px solid #E05453; outline-offset: 2px; border-radius: 6px; }
  .nav-lang-mobile { display: none; }
  .nav-overlay { display: none; }

  .hero {
    min-height: 100vh;
    display: flex; align-items: center;
    padding: 7rem 3rem 4rem;
    position: relative; overflow: hidden;
    background: linear-gradient(160deg, #E05453 0%, #C13483 30%, #7A2CA4 60%, #44319A 90%, #C13483 120%);
    background-size: 200% 200%;
    animation: heroShift 14s ease-in-out infinite alternate;
  }
  @keyframes heroShift { 0% { background-position: 0% 0%; } 100% { background-position: 100% 100%; } }
  .hero-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.35; animation: blobFloat 10s ease-in-out infinite alternate; }
  @keyframes blobFloat { 0% { transform: translateY(0) scale(1); } 100% { transform: translateY(-30px) scale(1.08); } }
  .hero-content { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
  .hero-left > * { opacity: 0; animation: riseIn 0.7s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hero-left > *:nth-child(1) { animation-delay: 0.05s; }
  .hero-left > *:nth-child(2) { animation-delay: 0.15s; }
  .hero-left > *:nth-child(3) { animation-delay: 0.28s; }
  .hero-left > *:nth-child(4) { animation-delay: 0.4s; }
  .hero-left > *:nth-child(5) { animation-delay: 0.5s; }
  @keyframes riseIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  .hero-badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.4); border-radius: 100px; padding: 0.4rem 1rem; font-size: 0.8rem; color: #ffffff; font-weight: 600; margin-bottom: 1.5rem; margin-right: 0.75rem; }
  .hero-badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #22C55E; display: block; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
  .hero h1 { font-family: 'Baloo 2', sans-serif; font-size: clamp(2.8rem, 5vw, 4.2rem); font-weight: 800; line-height: 1.04; letter-spacing: -0.01em; color: #fff; margin-bottom: 1.5rem; }
  .hero h1 em { font-style: normal; background: linear-gradient(90deg, #FFD9A0, #FFB4C6, #FFD9A0); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 5s linear infinite; }
  @keyframes shine { to { background-position: 200% center; } }
  .hero-desc { font-size: 1.05rem; line-height: 1.7; color: rgba(255,255,255,0.7); font-weight: 400; max-width: 440px; margin-bottom: 2.5rem; }
  .hero-ctas { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary { background: #E05453; color: #fff; border: none; padding: 0.85rem 2rem; border-radius: 100px; font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.9rem; cursor: pointer; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; display: inline-block; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,85,62,0.35); }
  .btn-outline { background: transparent; color: #fff; border: 1.5px solid rgba(255,255,255,0.3); padding: 0.85rem 2rem; border-radius: 100px; font-family: 'Nunito', sans-serif; font-weight: 600; font-size: 0.9rem; cursor: pointer; text-decoration: none; transition: border-color 0.2s, background 0.2s; display: inline-block; }
  .btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.08); }
  .hero-stats { display: flex; gap: 1rem; align-items: stretch; }
  .ai-stack-row { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .ai-pill { font-size: 0.72rem; font-weight: 600; color: #fff; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 100px; padding: 0.3rem 0.7rem; white-space: nowrap; }
  .stat-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 1.5rem 1rem; text-align: center; }
  .stat-num { font-family: 'Nunito', sans-serif; font-size: 2rem; font-weight: 800; color: #fff; }
  .stat-num span { color: #ffffff; }
  .stat-label { font-size: 0.78rem; color: rgba(255,255,255,0.85); margin-top: 0.25rem; font-weight: 400; }
  .hero-tags { margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tag { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.65); font-size: 0.78rem; padding: 0.35rem 0.9rem; border-radius: 100px; border: 1px solid rgba(255,255,255,0.1); }

  section { padding: 6rem 3rem; }
  .section-inner { max-width: 1100px; margin: 0 auto; }
  .section-label { display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #E05453; margin-bottom: 1rem; }
  .section-title { font-family: 'Baloo 2', sans-serif; font-size: clamp(1.8rem, 3vw, 2.8rem); font-weight: 800; letter-spacing: -0.01em; color: #1A1A2E; line-height: 1.12; }
  .section-title em { font-style: normal; background: linear-gradient(90deg, #E05453, #C13483); -webkit-background-clip: text; background-clip: text; color: transparent; }

  .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1); }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  .cases-grid { display: grid; gap: 2rem; margin-top: 3.5rem; }
  .case-card { display: grid; grid-template-columns: 1fr 1fr; gap: 0; background: #fff; border-radius: 24px; overflow: hidden; border: 1px solid rgba(26,26,46,0.07); transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s; cursor: pointer; text-decoration: none; color: inherit; position: relative; }
  .case-card::after { content: ''; position: absolute; inset: 0; border-radius: 24px; padding: 1.5px; background: linear-gradient(135deg, #E05453, #C13483, #7A2CA4, #44319A); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; transition: opacity 0.35s; pointer-events: none; }
  .case-card:hover { transform: translateY(-6px); box-shadow: 0 24px 64px rgba(68,49,154,0.16); }
  .case-card:hover::after { opacity: 1; }
  .case-card.reverse { direction: rtl; }
  .case-card.reverse > * { direction: ltr; }
  .case-visual { min-height: 340px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .case-visual-inner { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 5rem; transition: transform 0.45s cubic-bezier(0.22,1,0.36,1); }
  .case-card:hover .case-visual-inner { transform: scale(1.12); }
  .cv1 { background: linear-gradient(135deg, #1A1A2E, #2D3561); }
  .cv2 { background: linear-gradient(135deg, #7A2CA4, #9B7FDB); }
  .cv3 { background: linear-gradient(135deg, #E05453, #F5A623); }
  .case-body { padding: 2.5rem; display: flex; flex-direction: column; justify-content: center; }
  .case-tag { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.3rem 0.8rem; border-radius: 100px; margin-bottom: 1.25rem; display: inline-block; width: fit-content; }
  .tag-real-estate { background: #FEF0ED; color: #993C1D; }
  .tag-marketing { background: #EEF0FE; color: #3C3489; }
  .tag-event { background: #FEF9ED; color: #854F0B; }
  .case-body h3 { font-family: 'Nunito', sans-serif; font-size: 1.4rem; font-weight: 800; letter-spacing: -0.01em; line-height: 1.2; margin-bottom: 1rem; }
  .case-body p { font-size: 0.92rem; line-height: 1.7; color: #444; font-weight: 400; margin-bottom: 1.75rem; }
  .case-metrics { display: flex; gap: 1.5rem; margin-bottom: 2rem; }
  .metric-num { font-family: 'Nunito', sans-serif; font-size: 1.6rem; font-weight: 800; color: #E05453; }
  .metric-label { font-size: 0.73rem; color: #888; font-weight: 400; }
  .case-link { display: inline-flex; align-items: center; gap: 0.5rem; font-family: 'Nunito', sans-serif; font-size: 0.85rem; font-weight: 700; color: #E05453; text-decoration: none; }
  .case-link svg { transition: transform 0.2s; }
  .case-card:hover .case-link svg { transform: translateX(4px); }

  .linkedin-section { background: #1A1A2E; }
  .linkedin-section .section-title { color: #fff; }

  .blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 2.5rem; }
  .blog-card { text-align: left; background: #fff; border: 1px solid #eee; border-radius: 18px; padding: 1.75rem; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; display: flex; flex-direction: column; gap: 0.75rem; font: inherit; }
  .blog-card:hover { transform: translateY(-4px); box-shadow: 0 14px 34px rgba(0,0,0,0.08); }
  .blog-card:focus-visible { outline: 2px solid #E05453; outline-offset: 3px; }
  .blog-emoji { font-size: 2rem; }
  .blog-meta { font-size: 0.75rem; color: #999; text-transform: uppercase; letter-spacing: 0.08em; }
  .blog-card h3 { font-family: 'Baloo 2', sans-serif; font-size: 1.2rem; font-weight: 800; line-height: 1.25; color: #1A1A2E; }
  .blog-card p { font-size: 0.9rem; line-height: 1.6; color: #666; }
  .blog-readmore { margin-top: auto; font-size: 0.85rem; font-weight: 700; color: #E05453; }
  .post-body { max-width: 720px; }
  .post-body h2 { font-family: 'Baloo 2', sans-serif; font-size: 1.5rem; font-weight: 800; color: #1A1A2E; margin: 2rem 0 0.75rem; }
  .post-body h3 { font-family: 'Baloo 2', sans-serif; font-size: 1.2rem; font-weight: 700; color: #1A1A2E; margin: 1.5rem 0 0.5rem; }
  .post-body p { font-size: 1.05rem; line-height: 1.8; color: #333; margin-bottom: 1.1rem; }
  .post-body ul { margin: 0 0 1.1rem 1.25rem; }
  .post-body li { font-size: 1.05rem; line-height: 1.8; color: #333; margin-bottom: 0.4rem; }
  .post-body a { color: #C13483; }
  .post-back { background: none; border: 0; font: inherit; font-weight: 700; color: #E05453; cursor: pointer; padding: 0; }
  .post-back:focus-visible { outline: 2px solid #E05453; outline-offset: 3px; border-radius: 4px; }
  .linkedin-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px,1fr)); gap: 1.5rem; margin-top: 3rem; }
  .linkedin-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 1.75rem; transition: background 0.2s; }
  .linkedin-card:hover { background: rgba(255,255,255,0.1); }
  .li-visual { width: 100%; height: 140px; border-radius: 12px; margin-bottom: 1.25rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; }
  .li1 { background: linear-gradient(135deg, rgba(107,79,187,0.4), rgba(107,79,187,0.1)); }
  .li2 { background: linear-gradient(135deg, rgba(232,85,62,0.4), rgba(232,85,62,0.1)); }
  .linkedin-card h3 { font-family: 'Nunito', sans-serif; font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; line-height: 1.3; }
  .linkedin-card p { font-size: 0.83rem; color: rgba(255,255,255,0.85); line-height: 1.6; font-weight: 400; margin-bottom: 1.25rem; }
  .li-link { font-size: 0.8rem; font-weight: 600; color: #F5A623; text-decoration: none; display: flex; align-items: center; gap: 0.35rem; }

  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; margin-top: 3rem; }
  .about-text p { font-size: 1rem; line-height: 1.8; color: #444; font-weight: 400; margin-bottom: 1.25rem; }
  .skills-list { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 2rem; }
  .skill-chip { background: #fff; border: 1.5px solid rgba(26,26,46,0.1); border-radius: 100px; padding: 0.45rem 1.1rem; font-size: 0.8rem; font-weight: 500; color: #1A1A2E; }
  .about-card { background: linear-gradient(135deg, #1A1A2E, #2D3561); border-radius: 24px; padding: 2.5rem; color: #fff; }
  .about-card h3 { font-family: 'Nunito', sans-serif; font-size: 1.3rem; font-weight: 800; margin-bottom: 2rem; }
  .timeline-item { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
  .tl-dot { width: 10px; height: 10px; border-radius: 50%; background: #E05453; margin-top: 5px; flex-shrink: 0; }
  .tl-year { font-size: 0.75rem; color: rgba(255,255,255,0.7); margin-bottom: 0.2rem; }
  .tl-title { font-size: 0.9rem; font-weight: 500; color: #fff; }
  .tl-sub { font-size: 0.8rem; color: rgba(255,255,255,0.85); font-weight: 400; }

  .contact-section { background: linear-gradient(135deg, #C13483 0%, #44319A 100%); }
  .contact-inner { max-width: 700px; margin: 0 auto; text-align: center; }
  .contact-inner .section-label { color: rgba(255,255,255,0.7); }
  .contact-inner .section-title { color: #fff; }
  .contact-inner p { font-size: 1rem; color: rgba(255,255,255,0.8); margin: 1.5rem 0 2.5rem; line-height: 1.7; font-weight: 400; }
  .contact-links { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  .contact-link { display: flex; align-items: center; gap: 0.6rem; background: rgba(255,255,255,0.15); border: 1.5px solid rgba(255,255,255,0.25); padding: 0.8rem 1.5rem; border-radius: 100px; color: #fff; text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: background 0.2s; }
  .contact-link:hover { background: rgba(255,255,255,0.25); }

  footer { background: #1A1A2E; padding: 2rem 3rem; display: flex; justify-content: space-between; align-items: center; }
  footer p { font-size: 0.8rem; color: rgba(255,255,255,0.65); }
  footer a { color: rgba(255,255,255,0.65); font-size: 0.8rem; text-decoration: none; }

  /* CASE STUDY PAGE */
  .case-page { min-height: 100vh; padding-top: 0; }
  .case-hero {
    min-height: 60vh;
    padding: 8rem 3rem 5rem;
    color: #fff;
    position: relative;
    overflow: hidden;
    background-size: 200% 200% !important;
    animation: heroShift 14s ease-in-out infinite alternate;
  }
  .case-hero-blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.3; pointer-events: none; }
  .case-hero-inner { max-width: 900px; margin: 0 auto; position: relative; z-index: 2; }
  .back-btn {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: rgba(255,255,255,0.12);
    border: 1.5px solid rgba(255,255,255,0.25);
    border-radius: 100px;
    padding: 0.5rem 1.1rem;
    color: rgba(255,255,255,0.85);
    font-size: 0.82rem; font-weight: 600;
    cursor: pointer; margin-bottom: 2.5rem;
    font-family: 'Nunito', sans-serif;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  .back-btn:hover { background: rgba(255,255,255,0.2); border-color: #fff; color: #fff; }
  .case-hero h1 { font-family: 'Baloo 2', sans-serif; font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 800; letter-spacing: -0.015em; line-height: 1.1; margin-bottom: 1.25rem; }
  .case-hero-desc { font-size: 1.05rem; color: rgba(255,255,255,0.75); max-width: 640px; line-height: 1.7; font-weight: 400; }
  .case-hero-meta { display: flex; gap: 1.25rem; margin-top: 2.5rem; flex-wrap: wrap; }
  .case-meta-item { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 0.75rem 1.25rem; }
  .case-meta-label { font-size: 0.68rem; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.3rem; font-weight: 700; }
  .case-meta-value { font-size: 0.88rem; font-weight: 600; color: #fff; }
  .case-content { max-width: 900px; margin: 0 auto; padding: 4rem 3rem; background: #FAFAF7; }
  .video-block { margin-top: 2rem; background: linear-gradient(135deg, #1A1A2E, #44319A); border-radius: 20px; padding: 1.25rem; position: relative; }
  .video-block::before { content: ''; position: absolute; inset: 0; border-radius: 20px; padding: 1.5px; background: linear-gradient(135deg, #E05453, #C13483, #7A2CA4, #44319A); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }
  .video-block .video-frame { background: radial-gradient(ellipse at center, #2D3561 0%, #1A1A2E 100%); }
  .video-label { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.75); margin: 0.25rem 0 0.85rem 0.35rem; }
  .cs-section { margin-bottom: 4rem; }
  .cs-section h2 { font-family: 'Baloo 2', sans-serif; font-size: 1.6rem; font-weight: 800; letter-spacing: -0.01em; margin-bottom: 1.5rem; color: #1A1A2E; }
  .cs-section h2::after { content: ''; display: block; width: 32px; height: 3px; background: linear-gradient(90deg, #E05453, #C13483); border-radius: 4px; margin-top: 0.5rem; }
  .cs-section p { font-size: 0.98rem; line-height: 1.8; color: #555; font-weight: 400; margin-bottom: 1rem; }
  .problems-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem; }
  .problem-item { display: flex; gap: 0.75rem; align-items: flex-start; background: linear-gradient(135deg, rgba(224,84,83,0.07), rgba(193,52,131,0.07)); border: 1px solid rgba(224,84,83,0.15); border-radius: 12px; padding: 1rem 1.25rem; }
  .problem-icon { color: #E05453; font-size: 1rem; margin-top: 2px; flex-shrink: 0; }
  .problem-text { font-size: 0.88rem; line-height: 1.5; color: #444; font-weight: 400; }
  .goals-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px,1fr)); gap: 1rem; margin-top: 1.5rem; }
  .goal-card { background: #fff; border: 1.5px solid rgba(26,26,46,0.08); border-radius: 16px; padding: 1.25rem; text-align: center; transition: box-shadow 0.25s, transform 0.25s, border-color 0.25s; }
  .goal-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(193,52,131,0.15); border-color: #C13483; }
  .goal-card:hover .goal-icon { transform: scale(1.15) rotate(-4deg); }
  .goal-icon { font-size: 1.5rem; margin-bottom: 0.75rem; transition: transform 0.25s cubic-bezier(0.22,1,0.36,1); display: inline-block; }
  .goal-title { font-family: 'Nunito', sans-serif; font-size: 0.85rem; font-weight: 700; color: #1A1A2E; margin-bottom: 0.3rem; }
  .goal-desc { font-size: 0.78rem; color: #888; font-weight: 400; line-height: 1.4; }
  .phases-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 1.5rem; }
  .phase-card { border-radius: 20px; padding: 1.75rem 1.5rem; }
  .phase-num { font-family: 'Nunito', sans-serif; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.5rem; }
  .phase-title { font-family: 'Nunito', sans-serif; font-size: 0.95rem; font-weight: 800; margin-bottom: 0.6rem; }
  .phase-months { font-size: 0.75rem; font-weight: 500; opacity: 0.6; margin-bottom: 1rem; }
  .phase-items { font-size: 0.82rem; line-height: 1.7; font-weight: 400; }
  .ph1 { background: linear-gradient(135deg, rgba(68,49,154,0.12), rgba(68,49,154,0.05)); color: #3C3489; border: 1px solid rgba(68,49,154,0.15); }
  .ph2 { background: linear-gradient(135deg, rgba(122,44,164,0.12), rgba(122,44,164,0.05)); color: #5C1E80; border: 1px solid rgba(122,44,164,0.15); }
  .ph3 { background: linear-gradient(135deg, rgba(224,84,83,0.12), rgba(224,84,83,0.05)); color: #993C1D; border: 1px solid rgba(224,84,83,0.15); }
  .pillars-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem; }
  .pilar-card { background: #fff; border: 1.5px solid rgba(26,26,46,0.08); border-radius: 16px; padding: 1.25rem 1.5rem; transition: box-shadow 0.2s; }
  .pilar-card:hover { box-shadow: 0 6px 20px rgba(193,52,131,0.1); }
  .pilar-type { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #C13483; margin-bottom: 0.4rem; }
  .pilar-title { font-family: 'Nunito', sans-serif; font-size: 0.95rem; font-weight: 700; color: #1A1A2E; margin-bottom: 0.4rem; }
  .pilar-msg { font-size: 0.82rem; color: #666; font-style: italic; line-height: 1.5; font-weight: 400; }
  .tools-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px,1fr)); gap: 1rem; margin-top: 1.5rem; }
  .tool-item { background: #fff; border: 1.5px solid rgba(26,26,46,0.08); border-radius: 14px; padding: 1.25rem; text-align: center; transition: box-shadow 0.2s, transform 0.2s; }
  .tool-item:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(68,49,154,0.1); }
  .tool-icon { font-size: 1.8rem; margin-bottom: 0.5rem; }
  .tool-name { font-family: 'Nunito', sans-serif; font-size: 0.85rem; font-weight: 700; color: #1A1A2E; margin-bottom: 0.2rem; }
  .tool-use { font-size: 0.75rem; color: #888; font-weight: 400; }
  .results-grid-3 { grid-template-columns: repeat(auto-fit, minmax(220px,1fr)) !important; }
  .results-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px,1fr)); gap: 1.25rem; margin-top: 1.5rem; }
  .result-card { background: linear-gradient(135deg, #1A1A2E, #44319A); border-radius: 20px; padding: 1.75rem 1.5rem; text-align: center; border: 1px solid rgba(255,255,255,0.08); transition: transform 0.2s, box-shadow 0.2s; }
  .result-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(68,49,154,0.3); }
  .result-num { font-family: 'Baloo 2', sans-serif; font-size: 2.4rem; font-weight: 800; color: #ffffff; line-height: 1; }
  .result-label { font-size: 0.8rem; color: rgba(255,255,255,0.7); margin-top: 0.5rem; font-weight: 400; line-height: 1.4; }
  .process-step { display: flex; gap: 1.5rem; margin-bottom: 2rem; align-items: flex-start; }
  .step-num { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #E05453, #C13483); display: flex; align-items: center; justify-content: center; font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.9rem; color: #fff; flex-shrink: 0; }
  .step-body h3 { font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 1rem; margin-bottom: 0.4rem; color: #1A1A2E; }
  .step-body p { font-size: 0.88rem; color: #555; line-height: 1.6; font-weight: 400; margin: 0; }
  .logo-compare { display: flex; gap: 2rem; align-items: center; margin-top: 1.5rem; flex-wrap: wrap; }
  .logo-box { background: #fff; border-radius: 16px; padding: 2rem; flex: 1; min-width: 200px; text-align: center; border: 1.5px solid rgba(26,26,46,0.08); }
  .logo-box-label { font-size: 0.75rem; color: #888; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 1rem; }
  .logo-old { font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 1.1rem; color: #888; }
  .logo-new { font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 1.2rem; color: #1A1A2E; letter-spacing: -0.01em; }
  .logo-new span { color: #E05453; }
  .actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px,1fr)); gap: 1rem; margin-top: 1.5rem; }
  .action-item { background: #fff; border: 1.5px solid rgba(26,26,46,0.08); border-radius: 12px; padding: 1rem 1.25rem; font-size: 0.88rem; font-weight: 400; color: #444; display: flex; align-items: center; gap: 0.6rem; }
  .action-dot { width: 8px; height: 8px; border-radius: 50%; background: linear-gradient(135deg, #E05453, #C13483); flex-shrink: 0; }
  .final-statement { background: linear-gradient(135deg, #E05453, #C13483, #7A2CA4); background-size: 200% 200%; animation: heroShift 12s ease-in-out infinite alternate; border-radius: 24px; padding: 3rem; color: #fff; text-align: center; margin-top: 1.5rem; box-shadow: 0 20px 48px rgba(193,52,131,0.25); }
  .final-statement h3 { font-family: 'Baloo 2', sans-serif; font-size: 1.5rem; font-weight: 800; margin-bottom: 1rem; }
  .final-statement p { font-size: 0.95rem; line-height: 1.7; color: rgba(255,255,255,0.95); font-weight: 400; }
  .academic-badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.35); border-radius: 100px; padding: 0.4rem 1rem; font-size: 0.8rem; color: #ffffff; font-weight: 600; margin-bottom: 1.5rem; margin-right: 0.75rem; }

  .case-hero-inner.has-demo { max-width: 1120px; display: grid; grid-template-columns: minmax(0,1.15fr) minmax(0,1fr); gap: 3rem; align-items: center; }
  .case-hero-inner.has-demo h1 { font-size: clamp(2rem, 3.6vw, 2.9rem); }
  .ai-demo { background: #fff; color: #1A1A2E; border-radius: 20px; padding: 1.4rem 1.5rem 1.25rem; box-shadow: 0 30px 60px rgba(26,26,46,0.35); font-family: 'Nunito', sans-serif; text-align: left; }
  .ai-demo-label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.78rem; font-weight: 700; color: #7A2CA4; margin-bottom: 0.9rem; }
  .ai-demo-label::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: conic-gradient(#E05453, #C13483, #7A2CA4, #44319A, #E05453); }
  .ai-demo-q { background: #F3F1F8; border-radius: 14px; padding: 0.75rem 0.9rem; font-size: 0.92rem; font-weight: 700; line-height: 1.4; min-height: 3.2em; }
  .ai-demo-caret { display: inline-block; width: 2px; height: 1em; background: #C13483; margin-left: 2px; vertical-align: -0.12em; animation: aiBlink 0.9s steps(1) infinite; }
  .ai-demo-a { margin-top: 0.9rem; min-height: 6.2em; }
  .ai-demo-line { font-size: 0.88rem; line-height: 1.55; color: #3a3a52; margin-bottom: 0.45rem; opacity: 0; transform: translateY(6px); transition: opacity 0.5s ease, transform 0.5s ease; }
  .ai-demo-line.on { opacity: 1; transform: none; }
  .ai-demo-dots { display: flex; gap: 5px; padding: 0.4rem 0; }
  .ai-demo-dots span { width: 7px; height: 7px; border-radius: 50%; background: #C9C3DC; animation: aiDot 1s ease-in-out infinite; }
  .ai-demo-dots span:nth-child(2) { animation-delay: 0.15s; } .ai-demo-dots span:nth-child(3) { animation-delay: 0.3s; }
  .ai-demo-src-label { font-size: 0.75rem; font-weight: 700; color: #8a86a0; margin: 0.6rem 0 0.45rem; }
  .ai-demo-srcs { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .ai-demo-src { font-size: 0.78rem; font-weight: 700; padding: 0.35rem 0.7rem; border-radius: 999px; background: #F3F1F8; color: #5b5775; opacity: 0; transform: scale(0.85); transition: opacity 0.35s ease, transform 0.35s cubic-bezier(.2,1.4,.4,1); }
  .ai-demo-src.on { opacity: 1; transform: none; }
  .ai-demo-src.hit { background: #E05453; color: #fff; }
  .ai-demo-src.hit.on { animation: aiPing 1.4s ease-out 0.35s 2; }
  .ai-demo-note { font-size: 0.74rem; color: #8a86a0; margin-top: 0.9rem; line-height: 1.45; opacity: 0; transition: opacity 0.6s ease; }
  .ai-demo-note.on { opacity: 1; }
  @keyframes aiBlink { 50% { opacity: 0; } }
  @keyframes aiDot { 0%,100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(-4px); opacity: 1; } }
  @keyframes aiPing { 0% { box-shadow: 0 0 0 0 rgba(224,84,83,0.55); } 100% { box-shadow: 0 0 0 14px rgba(224,84,83,0); } }
  @media (max-width: 900px) { .case-hero-inner.has-demo { grid-template-columns: 1fr; gap: 2.25rem; } }
  .anat { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); gap: 1.75rem; align-items: start; margin-top: 1.25rem; }
  .anat-code { background: #1A1A2E; color: #E8E8F0; border-radius: 14px; padding: 1.25rem 1.35rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; line-height: 1.65; white-space: pre-wrap; margin: 0; }
  .anat-code .k { color: #F2A0C8; } .anat-code .h { color: #B9A6F5; font-weight: 700; }
  .anat-code .m { display: inline-flex; width: 1.25rem; height: 1.25rem; border-radius: 50%; background: #E05453; color: #fff; font-family: 'Nunito', sans-serif; font-size: 0.7rem; font-weight: 800; align-items: center; justify-content: center; margin-left: 0.4rem; vertical-align: 0.05em; }
  .anat-notes { display: grid; gap: 1rem; counter-reset: an; list-style: none; padding: 0; margin: 0; }
  .anat-notes li { display: grid; grid-template-columns: 1.6rem 1fr; gap: 0.6rem; }
  .anat-notes li::before { counter-increment: an; content: counter(an); width: 1.6rem; height: 1.6rem; border-radius: 50%; background: #E05453; color: #fff; font-family: 'Nunito', sans-serif; font-size: 0.8rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
  .anat-notes h3 { font-family: 'Nunito', sans-serif; font-size: 0.95rem; font-weight: 800; color: #1A1A2E; margin-bottom: 0.2rem; }
  .anat-notes p { font-size: 0.9rem; line-height: 1.6; color: #4a4a60; }
  .pipe { display: grid; margin-top: 0.5rem; }
  .pipe-stage { display: grid; grid-template-columns: 9.5rem 1fr; gap: 1.5rem; padding: 1.25rem 0; border-top: 1px solid #ece8f3; }
  .pipe-stage:first-child { border-top: 0; }
  .pipe-name { display: flex; align-items: baseline; gap: 0.55rem; font-family: 'Baloo 2', sans-serif; font-size: 1.25rem; font-weight: 800; color: #7A2CA4; }
  .pipe-name span { font-family: 'Nunito', sans-serif; font-size: 0.8rem; font-weight: 800; color: #C13483; }
  .pipe-skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem 1.5rem; }
  .pipe-skill h3 { font-family: 'Nunito', sans-serif; font-size: 0.98rem; font-weight: 800; color: #1A1A2E; margin-bottom: 0.25rem; display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
  .pipe-skill h3 small { font-size: 0.7rem; font-weight: 700; color: #7A2CA4; background: #F3F1F8; border-radius: 999px; padding: 0.15rem 0.55rem; }
  .pipe-skill p { font-size: 0.9rem; line-height: 1.6; color: #4a4a60; }
  @media (max-width: 900px) { .anat { grid-template-columns: 1fr; } .pipe-stage { grid-template-columns: 1fr; gap: 0.75rem; } }
  @media (max-width: 768px) {
    nav { padding: 1rem 1.5rem; }
    .nav-toggle { display: flex; }
    .nav-lang-mobile { display: flex; margin-left: auto; margin-right: 1rem; }
    .nav-lang-desktop { display: none; }
    .nav-links {
      position: fixed; top: 0; right: 0; bottom: 0; width: min(75vw, 300px);
      flex-direction: column; justify-content: center; align-items: flex-start;
      gap: 2rem; padding: 2rem 2.5rem; z-index: 110;
      background: linear-gradient(160deg, #C13483 0%, #7A2CA4 55%, #44319A 100%);
      transform: translateX(100%); transition: transform 0.32s cubic-bezier(0.22,1,0.36,1);
      box-shadow: -8px 0 30px rgba(0,0,0,0.25);
    }
    .nav-links.open { transform: translateX(0); }
    .nav-links a { font-size: 1.15rem; font-weight: 600; }
    .nav-overlay { display: block; position: fixed; inset: 0; z-index: 105; background: rgba(0,0,0,0.4); border: 0; cursor: pointer; }
    section { padding: 4rem 1.5rem; }
    .hero { padding: 6rem 1.5rem 3rem; }
    .hero-content { grid-template-columns: 1fr; gap: 2.5rem; }
    .hero-stats { flex-direction: column; }
    .case-card { grid-template-columns: 1fr; }
    .case-card.reverse { direction: ltr; }
    .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .problems-grid, .pillars-grid, .phases-grid { grid-template-columns: 1fr; }
    .case-hero { padding: 3rem 1.5rem 2.5rem; }
    .case-content { padding: 2.5rem 1.5rem; }
    footer { flex-direction: column; gap: 0.5rem; text-align: center; }
  }
`;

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

const ArrowRight = () => (
  <svg width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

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
      <div className="case-hero" style={{ background: `linear-gradient(160deg, ${post.accent} 0%, #C13483 45%, #7A2CA4 80%, #44319A 100%)` }}>
        <div className="case-hero-blob" style={{width:"360px",height:"360px",background:post.accent,top:"-90px",right:"-70px"}}/>
        <div className="case-hero-inner">
          <div className="case-tag" style={{ marginBottom: "1.25rem", background: "rgba(255,255,255,0.16)", color: "#fff" }}>{c.tag}</div>
          <h1>{c.title}</h1>
          <p className="case-hero-desc" style={{ marginTop: "1rem", opacity: 0.9 }}>{fmtDate(post.date, lang)} · {c.readingTime}</p>
        </div>
      </div>
      <div className="case-content">
        <article className="post-body">
          <Markdown text={c.body} />
        </article>
        <p style={{ marginTop: "2.5rem" }}>
          <button type="button" className="post-back" onClick={onBack}>{t.blog.back}</button>
        </p>
      </div>
    </div>
  );
}

function NavBar({ onGoHome, scrolled, t, lang, setLang }) {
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
    <nav style={{ boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none" }}>
      <div className="nav-brand syne" onClick={goHomeAndClose}>FRANCISCO<br/><span>CARLUCCI</span></div>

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
      <div className="case-hero" style={{ background: "linear-gradient(160deg, #E05453 0%, #C13483 35%, #7A2CA4 65%, #44319A 100%)" }}>
        <div className="case-hero-blob" style={{width:"400px",height:"400px",background:"#E05453",top:"-100px",right:"-80px"}}/>
        <div className="case-hero-blob" style={{width:"300px",height:"300px",background:"#7A2CA4",bottom:"-60px",left:"10%"}}/>
        <div className="case-hero-inner has-demo">
          <div>
          <div className="case-tag tag-real-estate" style={{ marginBottom: "1.25rem" }}>{t.tag}</div>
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
              <div className="problem-item" key={i}><span className="problem-icon" aria-hidden="true">✗</span><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.goalsTitle}</h2>
          <div className="goals-grid">
            {t.goals.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.processTitle}</h2>
          <div className="process-step"><div className="step-num">1</div><div className="step-body"><h3>{t.step1T}</h3><p>{t.step1P}</p></div></div>
          <div className="logo-compare">
            <div className="logo-box"><div className="logo-box-label">{t.logoBefore}</div><img src={imgLogoAnterior} loading="lazy" decoding="async" width="1470" height="426" alt="Logo anterior Inmobiliaria Carlucci" style={{width:"100%",maxWidth:"260px",height:"auto",objectFit:"contain"}}/></div>
            <div style={{fontSize:"1.5rem",color:"#ccc"}}>→</div>
            <div className="logo-box"><div className="logo-box-label">{t.logoAfter}</div><img src={imgLogoRedisenio} loading="lazy" decoding="async" width="856" height="322" alt="Carlucci Propiedades logo" style={{width:"100%",maxWidth:"260px",height:"auto",objectFit:"contain"}}/></div>
          </div>
          <div className="logo-compare" style={{marginTop:"1rem"}}>
            <div className="logo-box"><div className="logo-box-label">{t.officeBefore}</div><img src={fachadaAntes} loading="lazy" decoding="async" width="800" height="600" alt="Fachada anterior de Inmobiliaria Carlucci" style={{width:"100%",maxWidth:"340px",height:"auto",borderRadius:"10px"}}/></div>
            <div style={{fontSize:"1.5rem",color:"#ccc"}}>→</div>
            <div className="logo-box"><div className="logo-box-label">{t.officeAfter}</div><img src={fachadaDespues} loading="lazy" decoding="async" width="800" height="600" alt="Fachada renovada de Carlucci Propiedades" style={{width:"100%",maxWidth:"340px",height:"auto",borderRadius:"10px"}}/></div>
          </div>
          <div className="process-step" style={{marginTop:"2rem"}}><div className="step-num">2</div><div className="step-body"><h3>{t.step2T}</h3><p>{t.step2P}</p></div></div>
          <div style={{marginTop:"1.25rem"}}>
            <div style={{fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#7A2CA4",marginBottom:"0.6rem"}}>{t.schemaLabel}</div>
            <pre style={{background:"#1A1A2E",color:"#E8E8F0",borderRadius:"12px",padding:"1.25rem",overflowX:"auto",fontSize:"0.8rem",lineHeight:1.55,margin:0,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"}}><code>{`{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Carlucci Propiedades",
  "url": "https://icarlucci.com.ar",
  "areaServed": ["Ituzaingó", "Castelar", "Morón"],
  "knowsAbout": ["tasación", "venta", "alquiler"]
}`}</code></pre>
          </div>
          <div className="process-step" style={{marginTop:"2rem"}}><div className="step-num">3</div><div className="step-body"><h3>{t.step3T}</h3><p>{t.step3P}</p></div></div>
          <div className="actions-grid">
            {t.actions.map((a,i)=>(
              <div className="action-item" key={i}><span className="action-dot"/>{a}</div>
            ))}
          </div>
          <div className="process-step" style={{marginTop:"2rem"}}><div className="step-num">4</div><div className="step-body"><h3>{t.step4T}</h3><p>{t.step4P}</p></div></div>
          <div className="video-block" style={{marginTop:"2rem"}}>
            <div className="video-label">{t.contentLabel}</div>
            <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap",marginTop:"0.75rem"}}>
              <AutoVideo src={contenido1} width="368" height="660" aria-label={t.contentCaption} style={{width:"min(260px, 45%)",height:"auto",borderRadius:"14px",display:"block"}}/>
              <AutoVideo src={contenido2} width="296" height="526" aria-label={t.contentCaption} style={{width:"min(260px, 45%)",height:"auto",borderRadius:"14px",display:"block"}}/>
            </div>
            <p style={{fontSize:"0.85rem",color:"rgba(255,255,255,0.85)",marginTop:"0.75rem",lineHeight:1.5}}>{t.contentCaption}</p>
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.resultsTitle}</h2>
          <div className="results-grid results-grid-3">
            {t.results.map((r,i)=>(
              <div className="result-card" key={i}><div className="result-num"><CountUp value={r.num} locale={t.locale}/></div><div className="result-label">{r.l}</div></div>
            ))}
          </div>
          <div className="video-block" style={{marginTop:"2rem"}}>
            <div className="video-label">{t.serpLabel}</div>
            <AutoVideo src={serpVideo} width="768" height="432" aria-label={t.serpCaption} style={{width:"100%",height:"auto",borderRadius:"14px",display:"block",border:"1px solid #eee"}}/>
            <p style={{fontSize:"0.85rem",color:"rgba(255,255,255,0.85)",marginTop:"0.6rem",lineHeight:1.5}}>{t.serpCaption}</p>
          </div>
          <div style={{marginTop:"2rem"}}>
            <div style={{fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#7A2CA4",marginBottom:"0.6rem"}}>{t.gscLabel}</div>
            <img src={imgGscCarlucci} alt="Google Search Console — Carlucci Propiedades" loading="lazy" decoding="async" style={{width:"100%",height:"auto",borderRadius:"12px",border:"1px solid #eee",display:"block"}}/>
            <p style={{fontSize:"0.85rem",color:"#666",marginTop:"0.6rem",lineHeight:1.5}}>{t.gscCaption}</p>
          </div>
          <div className="final-statement" style={{marginTop:"2rem"}}>
            <h3>{t.proofT}</h3>
            <p>{t.proofP}</p>
          </div>
          <div className="final-statement" style={{marginTop:"1.5rem"}}>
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
      <div className="case-hero" style={{ background: "linear-gradient(160deg, #44319A 0%, #7A2CA4 50%, #E05453 100%)" }}>
        <div className="case-hero-blob" style={{width:"400px",height:"400px",background:"#7A2CA4",top:"-100px",right:"-80px"}}/>
        <div className="case-hero-blob" style={{width:"300px",height:"300px",background:"#E05453",bottom:"-60px",left:"10%"}}/>
        <div className="case-hero-inner">
          <div className="case-tag" style={{ marginBottom: "1.25rem", background: "rgba(255,255,255,0.16)", color: "#fff" }}>{t.tag}</div>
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
              <div className="problem-item" key={i}><span className="problem-icon" aria-hidden="true">✗</span><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.principlesTitle}</h2>
          <div className="goals-grid">
            {t.principles.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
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
          <div className="final-statement" style={{marginTop:"2rem"}}>
            <h3>{t.finalT}</h3>
            <p>{t.finalP}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseCopywriting({ t }) {
  return (
    <div className="case-page">
      <div className="case-hero" style={{ background: "linear-gradient(160deg, #C13483 0%, #7A2CA4 45%, #44319A 100%)" }}>
        <div className="case-hero-blob" style={{width:"400px",height:"400px",background:"#C13483",top:"-100px",right:"-80px"}}/>
        <div className="case-hero-blob" style={{width:"300px",height:"300px",background:"#44319A",bottom:"-60px",left:"10%"}}/>
        <div className="case-hero-inner">
          <div className="case-tag" style={{ marginBottom: "1.25rem", background: "rgba(255,255,255,0.16)", color: "#fff" }}>{t.tag}</div>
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
              <div className="problem-item" key={i}><span className="problem-icon" aria-hidden="true">✗</span><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.methodTitle}</h2>
          <div className="goals-grid">
            {t.method.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.brandsTitle}</h2>
          <div className="goals-grid">
            {t.brands.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>
        <div className="cs-section">
          <h2>{t.samplesTitle}</h2>
          <div style={{display:"grid",gap:"1.5rem",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",marginTop:"1.75rem"}}>
            {t.samples.map((s,i)=>(
              <div key={i} style={{display:"flex",flexDirection:"column",background:"#fff",border:"1px solid rgba(26,26,46,0.08)",borderTop:"3px solid #C13483",borderRadius:"16px",padding:"1.75rem",boxShadow:"0 10px 30px rgba(68,49,154,0.06)"}}>
                <div aria-hidden="true" style={{fontFamily:"'Baloo 2', sans-serif",fontSize:"3rem",lineHeight:0.7,color:"#C13483",marginBottom:"0.4rem"}}>“</div>
                <p style={{fontFamily:"'Baloo 2', sans-serif",fontSize:"1.2rem",fontWeight:700,lineHeight:1.4,color:"#1A1A2E",margin:"0 0 1.25rem",flex:"1 0 auto"}}>{s.quote}</p>
                <div style={{fontSize:"0.7rem",fontWeight:800,letterSpacing:"0.1em",textTransform:"uppercase",color:"#C13483",background:"transparent",borderTop:"1px solid rgba(26,26,46,0.08)",paddingTop:"0.85rem"}}>{s.brand}</div>
              </div>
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
          <div style={{marginTop:"2rem"}}>
            <div style={{fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#C13483",marginBottom:"0.85rem"}}>{t.embedLabel}</div>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7394707279264018432" target="_blank" rel="noreferrer" style={{display:"flex",gap:"1.25rem",alignItems:"center",background:"#fff",border:"1px solid rgba(26,26,46,0.1)",borderRadius:"14px",padding:"1rem",textDecoration:"none",color:"inherit",maxWidth:"560px"}}>
              <img src={imgPomelli} alt="Carrusel POMELLI en LinkedIn" width="662" height="854" loading="lazy" decoding="async" style={{width:"116px",height:"auto",borderRadius:"10px",flex:"0 0 auto"}}/>
              <div>
                <div style={{fontFamily:"'Nunito', sans-serif",fontWeight:800,fontSize:"1rem",color:"#1A1A2E",marginBottom:"0.35rem"}}>{t.embedTitle}</div>
                <div style={{fontSize:"0.85rem",color:"#555",lineHeight:1.5,marginBottom:"0.5rem"}}>{t.embedDesc}</div>
                <div style={{fontSize:"0.8rem",fontWeight:700,color:"#C13483"}}>{t.embedCta}</div>
              </div>
            </a>
          </div>
          <div className="final-statement" style={{marginTop:"2rem"}}>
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
      <div className="case-hero" style={{ background: "linear-gradient(160deg, #44319A 0%, #7A2CA4 40%, #C13483 80%, #E05453 100%)" }}>
        <div className="case-hero-blob" style={{width:"350px",height:"350px",background:"#7A2CA4",top:"-80px",right:"-60px"}}/>
        <div className="case-hero-blob" style={{width:"280px",height:"280px",background:"#C13483",bottom:"-40px",left:"15%"}}/>
        <div className="case-hero-inner">
          <div className="academic-badge">{t.badge}</div>
          <div className="case-tag tag-marketing" style={{ marginBottom: "1.25rem" }}>{t.tag}</div>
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
              <div className="problem-item" key={i}><span className="problem-icon" aria-hidden="true">✗</span><span className="problem-text">{p}</span></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.goalsTitle}</h2>
          <div className="goals-grid">
            {t.goals.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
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
              <div className="tool-item" key={i}><div className="tool-icon" aria-hidden="true">{tl.icon}</div><div className="tool-name">{tl.n}</div><div className="tool-use">{tl.u}</div></div>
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
          <div className="final-statement" style={{marginTop:"2rem"}}>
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
      <div className="case-hero" style={{ background: "linear-gradient(160deg, #C13483 0%, #E05453 40%, #7A2CA4 75%, #44319A 100%)" }}>
        <div className="case-hero-blob" style={{width:"400px",height:"400px",background:"#E05453",top:"-100px",right:"-60px"}}/>
        <div className="case-hero-blob" style={{width:"250px",height:"250px",background:"#44319A",bottom:"-50px",left:"20%"}}/>
        <div className="case-hero-inner">
          <div className="case-tag tag-event" style={{ marginBottom: "1.25rem" }}>{t.tag}</div>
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
            <div className="video-frame" style={{position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden",borderRadius:"14px"}}>
              <iframe
                style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",border:0,borderRadius:"14px"}}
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
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <h2>{t.editorialTitle}</h2>
          <div className="goals-grid">
            {t.editorial.map((g,i)=>(
              <div className="goal-card" key={i}><div className="goal-icon" aria-hidden="true">{g.icon}</div><div className="goal-title">{g.t}</div><div className="goal-desc">{g.d}</div></div>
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
  const CASE_IDS = ["carlucci", "skills", "batech", "promptday", "copywriting"];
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
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "en" ? "en" : "es"; } catch { return "es"; }
  });

  const t = STR[lang];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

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
    const caseTitles = { carlucci: t.caseCarlucci.h1, skills: t.caseSkills.h1, batech: t.caseBatech.h1, promptday: t.casePromptday.h1, copywriting: t.caseCopywriting.h1 };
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

  const IMG_AVATAR = imgAvatar;
  const IMG_CARLUCCI = imgCaseCarlucci;
  const IMG_BATECH = imgCaseBatech;

  const CaseImage = ({ src, alt, accent, fit="cover", position="center center" }) => (
    <div style={{width:"100%",height:"100%",position:"relative",overflow:"hidden",minHeight:"340px",background:accent+"22",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <img src={src} alt={alt} loading="lazy" decoding="async" style={{width:"100%",height:"100%",objectFit:fit,objectPosition:position,display:"block"}}/>
      {fit==="cover" && <div style={{position:"absolute",inset:0,background:`linear-gradient(to right, ${accent}33 0%, transparent 60%)`}}/>}
    </div>
  );

  const caseIllustrations = {
    promptday: <CaseImage src={imgCasePromptday} alt="AI PrompT Day 2026 Barcelona" accent="#F5A623" position="center center"/>,
    carlucci: <CaseImage src={IMG_CARLUCCI} alt="Carlucci Propiedades web" accent="#E05453"/>,
    skills: <div style={{width:"100%",height:"100%",minHeight:"340px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.85rem",background:"linear-gradient(135deg,#44319A,#7A2CA4 55%,#E05453)"}}><div style={{fontSize:"4.5rem",lineHeight:1}} aria-hidden="true">🧩</div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,letterSpacing:"0.14em",fontSize:"0.8rem",color:"rgba(255,255,255,0.92)",textTransform:"uppercase"}}>SKILLS</div></div>,
    copywriting: <div style={{width:"100%",height:"100%",minHeight:"340px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.85rem",background:"linear-gradient(135deg,#C13483,#7A2CA4 55%,#44319A)"}}><div style={{fontSize:"4.5rem",lineHeight:1}} aria-hidden="true">✍️</div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,letterSpacing:"0.14em",fontSize:"0.8rem",color:"rgba(255,255,255,0.92)",textTransform:"uppercase"}}>COPY</div></div>,
    batech: <CaseImage src={IMG_BATECH} alt="BATECH Digital Marketing Plan" accent="#7A2CA4"/>,
  };
  const caseTagClasses = { promptday: "tag-event", carlucci: "tag-real-estate", skills: "tag-marketing", batech: "tag-marketing", copywriting: "tag-marketing" };
  const caseOrder = [
    { id: "carlucci", reverse: false },
    { id: "skills", reverse: true },
    { id: "promptday", reverse: false },
    { id: "copywriting", reverse: true },
    { id: "batech", reverse: false },
  ];
  const cases = caseOrder.map(({ id, reverse }) => ({
    id, reverse,
    tagClass: caseTagClasses[id],
    illustration: caseIllustrations[id],
    ...t.portfolio.cases[id],
  }));

  const navProps = { onGoHome: goHome, scrolled, t, lang, setLang };

  if (page === "carlucci") return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseCarlucci t={t.caseCarlucci}/></main><Footer/></>);
  if (page === "skills") return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseSkills t={t.caseSkills}/></main><Footer/></>);
  if (page === "copywriting") return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseCopywriting t={t.caseCopywriting}/></main><Footer/></>);
  if (page === "batech") return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CaseBatech t={t.caseBatech}/></main><Footer/></>);
  if (page === "promptday") return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><CasePromptDay t={t.casePromptday}/></main><Footer/></>);
  if (page.startsWith("post:")) {
    const post = POSTS.find(x => x.slug === page.slice(5));
    if (post) return (<><style>{styles}</style><NavBar {...navProps}/><main id="contenido" tabIndex={-1}><BlogPost post={post} lang={lang} t={t} onBack={() => setPage("home")}/></main><Footer/></>);
  }

  return (
    <>
      <style>{styles}</style>
      <NavBar {...navProps}/>

      <a href="#contenido" className="skip-link" style={{position:"absolute",top:"-100px",left:0,background:"#E05453",color:"#fff",padding:"0.5rem 1rem",zIndex:200,borderRadius:"0 0 8px 0",fontWeight:700,transition:"top 0.2s"}} onFocus={e=>e.target.style.top="0"} onBlur={e=>e.target.style.top="-100px"}>{t.skip}</a>
      <main id="contenido" tabIndex={-1}>
      <div className="hero">
        <div className="hero-blob" style={{width:500,height:500,background:"#C13483",top:"-100px",right:"-100px"}}/>
        <div className="hero-blob" style={{width:400,height:400,background:"#44319A",bottom:"-80px",left:"-80px"}}/>
        <div className="hero-content">
          <div>
            <div className="hero-badge">{t.hero.badge}</div>
            <h1 className="syne">{t.hero.hello}<br/>{t.hero.im} <em>Francisco</em><br/><em>Carlucci</em></h1>
            <p className="hero-desc">{t.hero.desc}</p>
            <div className="hero-ctas">
              <a href="#portfolio" className="btn-primary">{t.hero.ctaCases}</a>
              <a href="mailto:fjcarlucci.mkt@gmail.com" className="btn-outline">{t.hero.ctaWrite}</a>
            </div>
            <div className="hero-tags">
              {t.hero.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"0"}}>
            <img src={IMG_AVATAR} alt="Francisco Carlucci" fetchpriority="high" decoding="async" width="395" height="560" style={{width:"280px",height:"auto",objectFit:"contain",marginBottom:"-30px",position:"relative",zIndex:2}}/>
            <div className="hero-stats" style={{position:"relative",zIndex:1,width:"100%"}}>
              <div className="stat-card" style={{flex:"0 0 auto",minWidth:"110px"}}><div className="stat-num">+10</div><div className="stat-label">{t.hero.statYears}</div></div>
              <div className="stat-card ai-stack-card" style={{flex:1}}>
                <div className="stat-label" style={{marginBottom:"0.6rem",fontWeight:600,color:"rgba(255,255,255,0.9)"}}>{t.hero.aiStack}</div>
                <div className="ai-stack-row">
                  {["ChatGPT","Gemini","Claude","Copilot","Firefly","Suno","Eleven Labs","HeyGen"].map(tool=>
                    <span className="ai-pill" key={tool}>{tool}</span>
                  )}
                </div>
              </div>
            </div>
            <div style={{marginTop:"1.5rem",background:"rgba(255,255,255,0.06)",borderRadius:"20px",padding:"1.5rem",border:"1px solid rgba(255,255,255,0.1)"}}>
              <p style={{fontSize:"0.88rem",color:"rgba(255,255,255,0.6)",fontWeight:300,lineHeight:1.7,fontStyle:"italic"}}>
                {t.hero.quote}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section id="portfolio" style={{background:"#FAFAF7"}}>
        <div className="section-inner">
          <span className="section-label">{t.portfolio.label}</span>
          <h2 className="section-title syne">{t.portfolio.titlePre}<em>{t.portfolio.titleEm}</em></h2>
          <div className="cases-grid">
            {cases.map((c) => (
              <div className={`case-card${c.reverse?" reverse":""}`} key={c.id} onClick={() => setPage(c.id)}>
                <div className="case-visual" style={{position:"relative",overflow:"hidden"}}>{c.illustration}</div>
                <div className="case-body">
                  <span className={`case-tag ${c.tagClass}`}>{c.tag}</span>
                  <h3 className="syne">{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="case-metrics">
                    {c.metrics.map((m,j)=>(
                      <div key={j}><div className="metric-num">{m.num}</div><div className="metric-label">{m.l}</div></div>
                    ))}
                  </div>
                  <button type="button" className="case-link" aria-label={`${t.portfolio.readCaseAria}: ${c.title}`} onClick={(e) => { e.stopPropagation(); setPage(c.id); }}>{t.portfolio.readCase} <ArrowRight/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="linkedin-section">
        <div className="section-inner">
          <span className="section-label" style={{color:"rgba(255,255,255,0.75)"}}>{t.linkedin.label}</span>
          <h2 className="section-title syne">{t.linkedin.titlePre}<em style={{color:"#F5A623"}}>{t.linkedin.titleEm}</em></h2>
          <div className="linkedin-grid">
            <div className="linkedin-card">
              <div className="li-visual li1" aria-hidden="true">🍊</div>
              <h3>{t.linkedin.cards[0].title}</h3>
              <p>{t.linkedin.cards[0].desc}</p>
              <a href="https://www.linkedin.com/posts/franciscocarlucci_ia-tecnologaeda-vaednculoshumanos-ugcPost-7369285686132219905-jf4a" target="_blank" rel="noreferrer" className="li-link">{t.linkedin.viewPost}</a>
            </div>
            <div className="linkedin-card">
              <div className="li-visual li2" aria-hidden="true">💬</div>
              <h3>{t.linkedin.cards[1].title}</h3>
              <p>{t.linkedin.cards[1].desc}</p>
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7394707279264018432" target="_blank" rel="noreferrer" className="li-link">{t.linkedin.viewPost}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" style={{background:"#FAFAF7"}}>
        <div className="section-inner">
          <span className="section-label">{t.blog.label}</span>
          <h2 className="section-title syne">{t.blog.titlePre}<em>{t.blog.titleEm}</em></h2>
          <p style={{color:"#666",maxWidth:"600px",marginTop:"0.5rem"}}>{t.blog.intro}</p>
          {POSTS.length === 0 ? (
            <p style={{color:"#999",marginTop:"2rem"}}>{t.blog.empty}</p>
          ) : (
            <div className="blog-grid">
              {[...POSTS].sort((a,b) => b.date.localeCompare(a.date)).map((post) => {
                const c = post[lang];
                return (
                  <button type="button" className="blog-card" key={post.slug} onClick={() => setPage("post:" + post.slug)} aria-label={`${t.blog.readMore}: ${c.title}`}>
                    <div className="blog-emoji" aria-hidden="true">{post.emoji}</div>
                    <div className="blog-meta">{c.tag} · {fmtDate(post.date, lang)}</div>
                    <h3>{c.title}</h3>
                    <p>{c.excerpt}</p>
                    <span className="blog-readmore">{t.blog.readMore} →</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section id="sobre-mi" style={{background:"#fff"}}>
        <div className="section-inner">
          <span className="section-label">{t.about.label}</span>
          <h2 className="section-title syne">{t.about.titlePre}<br/><em>{t.about.titleEm}</em></h2>
          <div className="about-grid">
            <div className="about-text">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <div className="skills-list">
                {t.about.skills.map(s=><span className="skill-chip" key={s}>{s}</span>)}
              </div>
            </div>
            <div className="about-card">
              <h3 className="syne">{t.about.timelineTitle}</h3>
              {t.about.timeline.map((item,i)=>(
                <div className="timeline-item" key={i}>
                  <div className="tl-dot"/>
                  <div><div className="tl-year">{item.y}</div><div className="tl-title">{item.t}</div><div className="tl-sub">{item.s}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="contact-section">
        <div className="contact-inner">
          <span className="section-label">{t.contact.label}</span>
          <h2 className="section-title syne">{t.contact.title}</h2>
          <p>{t.contact.desc}</p>
          <div className="contact-links">
            <a href="mailto:fjcarlucci.mkt@gmail.com" className="contact-link" aria-label={t.contact.ariaEmail}>✉️ fjcarlucci.mkt@gmail.com</a>
            <a href="https://www.linkedin.com/in/franciscocarlucci" target="_blank" rel="noreferrer" className="contact-link" aria-label={t.contact.ariaLinkedin}>💼 LinkedIn</a>
            <a href="/cv-francisco-carlucci.pdf" download="CV-Francisco-Carlucci.pdf" className="contact-link" aria-label={t.contact.ariaCv}>{t.contact.cv}</a>
          </div>
        </div>
      </section>
      </main>

      <Footer/>
    </>
  );
}
