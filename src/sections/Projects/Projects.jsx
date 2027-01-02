import { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ProjectsStyles.module.css';
import freshBurger from '../../assets/fresh-burger.png';
import hipsster from '../../assets/hipsster.png';
import pos from '../../assets/pos.png';
import poleasyLogo from '../../assets/poleasy_logo.jpeg';
import novocabs from '../../assets/novocabs.webp';
import an2cabs from '../../assets/an2cabs.webp';
import xtraplayer from '../../assets/xtraplayer.jpg';
import athenaFlowers from '../../assets/athena_flowers.webp';
import aiDating from '../../assets/ai_dating.png';
import wievedShot1 from '../../assets/screenshots/wieved_1.jpg';
import wievedShot2 from '../../assets/screenshots/wieved_2.jpg';
import wievedShot3 from '../../assets/screenshots/wieved_3.jpg';
import mocktest from '../../assets/mocktest.png';
import domino from '../../assets/domino.png';
import dominoShot1 from '../../assets/screenshots/domino_1.jpg';
import dominoShot2 from '../../assets/screenshots/domino_2.jpg';
import dominoShot3 from '../../assets/screenshots/domino_3.jpg';
import herSecretDesires from '../../assets/her_secret_desires.png';
import sensitivegpt from '../../assets/sensitivegpt.png';
import nuvani from '../../assets/nuvani.png';
import gilligans from '../../assets/gilligans.png';
import matchgeni from '../../assets/matchgeni.png';
import actorleague from '../../assets/actorleague.png';
import actorShot1 from '../../assets/screenshots/actorleague_1.jpg';
import actorShot2 from '../../assets/screenshots/actorleague_2.jpg';
import actorShot3 from '../../assets/screenshots/actorleague_3.jpg';
import athenaShot1 from '../../assets/screenshots/athena_1.jpg';
import athenaShot2 from '../../assets/screenshots/athena_2.jpg';
import athenaShot3 from '../../assets/screenshots/athena_3.jpg';
import novoShot1 from '../../assets/screenshots/novocabs_1.jpg';
import novoShot2 from '../../assets/screenshots/novocabs_2.jpg';
import novoShot3 from '../../assets/screenshots/novocabs_3.jpg';
import an2Shot1 from '../../assets/screenshots/an2cabs_1.jpg';
import an2Shot2 from '../../assets/screenshots/an2cabs_2.jpg';
import an2Shot3 from '../../assets/screenshots/an2cabs_3.jpg';
import secureShot1 from '../../assets/screenshots/secure2go_1.jpg';
import secureShot2 from '../../assets/screenshots/secure2go_2.jpg';
import secureShot3 from '../../assets/screenshots/secure2go_3.jpg';
import posShot1 from '../../assets/screenshots/pos_1.jpg';
import posShot2 from '../../assets/screenshots/pos_2.jpg';
import posShot3 from '../../assets/screenshots/pos_3.jpg';
import CaseStudyModal from '../../components/CaseStudyModal';

const FEATURED = [
  {
    src: nuvani,
    meta: 'Wellness & Learning · Dual App · 2026',
    title: 'Nuvani — User & Instructor',
    description:
      'Dual-app wellness and learning ecosystem with daily rituals, voice journals, video courses, assessments, certificates, community discussions, and a wellness shop.',
    wins: [
      { b: 'Dual', label: 'user + instructor apps' },
      { b: 'Stripe + IAP', label: 'subscriptions' },
      { b: 'EN / FR', label: 'localization' },
    ],
    cta: 'Coming soon',
    link: '#',
    themeClass: 'cardLavender',
    modalBg: 'linear-gradient(135deg, #2d1f66 0%, #160f30 100%)',
    screenSub: 'Dual Wellness & Learning App',
    stack: ['React Native', 'Socket.IO', 'Stripe', 'Apple/Google IAP', 'FCM', 'EN/FR i18n'],
    highlights: [
      'Dual-app ecosystem connecting learners & instructors in real time',
      'Daily rituals, voice journal, nervous system & body activation sessions',
      'Video courses, quizzes, custom certificates & wellness e-commerce shop',
      'Stripe + native IAP subscriptions, deep linking & EN/FR localization',
    ],
  },
  {
    src: gilligans,
    meta: 'Hospitality & Stays · RN 0.83 · 2026',
    title: 'Gilligans',
    description:
      'All-in-one guest experience app — room bookings, stay extensions, digital room keys, housekeeping requests, dining reservations, food ordering, events, and loyalty rewards.',
    wins: [
      { b: 'RN 0.83', label: 'Zustand + Stripe' },
      { b: 'Auth', label: 'OTP, Google & Apple' },
      { b: 'FCM', label: 'Notifee push alerts' },
    ],
    cta: 'Coming soon',
    link: '#',
    themeClass: 'cardPeach',
    modalBg: 'linear-gradient(135deg, #d6551e 0%, #6b2407 100%)',
    screenSub: 'Guest Hospitality Experience',
    stack: ['React Native 0.83', 'Zustand', 'Stripe', 'OTP / Social Auth', 'FCM / Notifee'],
    highlights: [
      'End-to-end room booking, modification, and stay extension flows',
      'Digital room keys, housekeeping requests & helpdesk tickets',
      'Dining reservations, food ordering, events & loyalty rewards',
      'Seamless Stripe payments with FCM & Notifee notifications',
    ],
  },
  {
    src: matchgeni,
    meta: 'AI Matchmaking · RN 0.88 · 2026',
    title: 'Match Geni',
    description:
      'AI-powered dating app combining smart matchmaking with real trust — AI Face Reading, live selfie & ID verification, video intros, discovery radius, chat, and calls.',
    wins: [
      { b: 'RN 0.88', label: 'TypeScript' },
      { b: 'Vision', label: 'face detection + ID' },
      { b: '50+', label: 'Jest test files' },
    ],
    cta: 'Coming soon',
    link: '#',
    themeClass: 'cardRose',
    modalBg: 'linear-gradient(135deg, #8b1e49 0%, #3d0c1f 100%)',
    screenSub: 'AI Matchmaking & Trust',
    stack: ['React Native 0.88', 'TypeScript', 'VisionCamera', 'Stripe', 'Jest (50+ tests)'],
    highlights: [
      'AI Face Reading paired with real-time VisionCamera face detection',
      'Live selfie & Screenlyy driving license / ID verification flow',
      'Video intros, search radius controls, chat & in-app calling',
      '50+ Jest test files ensuring stability across core user flows',
    ],
  },
  {
    src: actorleague,
    meta: 'Casting & Competitions · iOS & Android · 2026',
    title: 'The Actors League',
    description:
      'National acting competition app enabling performers to register, pay entry fees via Razorpay, and record live auditions in-app with smart VisionCamera face detection.',
    wins: [
      { b: 'Live', label: 'Play Store & App Store' },
      { b: 'RN 0.87', label: 'VisionCamera' },
      { b: 'EN / HI', label: 'multi-language' },
    ],
    links: [
      {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.actorleague.mobile&hl=en_US',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/in/app/the-actors-league/id6838191321',
      },
    ],
    themeClass: 'cardDark',
    modalBg: 'linear-gradient(135deg, #2b2416 0%, #0c0b10 100%)',
    screenSub: 'Live on Play & App Store',
    screenshots: [actorShot1, actorShot2, actorShot3],
    stack: ['React Native 0.87', 'TypeScript', 'VisionCamera', 'Razorpay', 'EN / HI i18n'],
    highlights: [
      'In-app video audition recording with live VisionCamera face detection',
      'Multi-step registrations, acting categories & guardian consent flow',
      'Razorpay payment integration & real-time submission status tracking',
      'Multi-language support (English & Hindi) live on both stores',
    ],
  },
];

const CATEGORIES = [
  'All',
  'AI & Dating',
  'EdTech',
  'E-commerce & POS',
  'Mobility & FinTech',
];

function AutoSlideShot({ logo, title, shots = [] }) {
  const slides = [{ type: 'logo', src: logo }, ...shots.map((s) => ({ type: 'shot', src: s }))];
  const [idx, setIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || !inView) return undefined;
    const timer = setTimeout(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearTimeout(timer);
  }, [idx, slides.length, inView]);

  const activeSlide = idx % slides.length;

  return (
    <div ref={wrapRef} className={styles.autoGallery}>
      <div className={styles.realShotFrame}>
        {slides.map((s, sIdx) => {
          const isActive = sIdx === activeSlide;
          return s.type === 'logo' ? (
            <div
              key="logo"
              className={`${styles.logoSlide} ${styles.slideLayer} ${isActive ? styles.slideActive : ''}`}
              aria-hidden={!isActive}
            >
              <div className={styles.phoneIsland} />
              <img src={s.src} alt={`${title} logo`} className={styles.logoSlideImg} loading="eager" decoding="sync" />
              <span className={styles.phoneTitle}>{title}</span>
            </div>
          ) : (
            <img
              key={`shot-${sIdx}`}
              src={s.src}
              alt={`${title} screenshot ${sIdx}`}
              className={`${styles.realShotAutoImg} ${styles.slideLayer} ${isActive ? styles.slideActive : ''}`}
              loading="eager"
              decoding="sync"
              aria-hidden={!isActive}
            />
          );
        })}
      </div>

      {slides.length > 1 && (
        <div
          className={styles.featuredSlideNav}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIdx((prev) => (prev - 1 + slides.length) % slides.length)}
            className={styles.navCircle}
          >
            <ChevronLeft size={14} />
          </button>
          <div className={styles.shotDots}>
            {slides.map((_, sIdx) => (
              <button
                key={sIdx}
                type="button"
                aria-label={sIdx === 0 ? 'Show app logo' : `Show screenshot ${sIdx}`}
                onClick={() => setIdx(sIdx)}
                className={`${styles.shotDot} ${(idx % slides.length) === sIdx ? styles.shotDotActive : ''}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIdx((prev) => (prev + 1) % slides.length)}
            className={styles.navCircle}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(min-width: 900px)').matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const moreProjects = useMemo(
    () => [
      {
        src: domino,
        screenshots: [dominoShot1, dominoShot2, dominoShot3],
        link: 'https://apps.apple.com/us/app/ettan-ai/id6805491382',
        category: 'EdTech',
        h3: 'Domino (Ettan AI) Teacher & Parent',
        p: 'Redefining parent-teacher collaboration with student screenings, child reports, real-time chat, and activity tracking.',
        tags: ['React Native', 'EdTech', 'Real-time Chat'],
      },
      {
        src: mocktest,
        link: '#',
        category: 'EdTech',
        h3: 'Mock Warrior',
        p: 'Competitive exam mock test platform featuring smart exam filters and detailed performance analytics.',
        tags: ['React Native', 'Exams', 'Analytics'],
      },
      {
        src: aiDating,
        screenshots: [wievedShot1, wievedShot2, wievedShot3],
        link: 'https://play.google.com/store/apps/details?id=com.wieved.social&hl=en_IN',
        category: 'AI & Dating',
        h3: 'AI Dating (Wieved)',
        p: 'Smart matchmaking app with AI-powered profile matching, real-time chat, and conversation assistance.',
        tags: ['React Native', 'AI Matching', 'Chat'],
      },
      {
        src: herSecretDesires,
        link: 'https://www.zayli.com.au/Website/sign-in',
        category: 'AI & Dating',
        h3: 'Her Secret Desires',
        p: 'Modern dating app crafted for seamless matching, real-time communication, and premium social interaction.',
        tags: ['React Native', 'Dating', 'Social'],
      },
      {
        src: sensitivegpt,
        link: '#',
        category: 'AI & Dating',
        h3: 'SensitiveGPT',
        p: 'Mental wellness AI app helping users track emotions, analyze energy patterns, and receive supportive guidance.',
        tags: ['React Native', 'AI', 'Wellness'],
      },
      {
        src: athenaFlowers,
        screenshots: [athenaShot1, athenaShot2, athenaShot3],
        link: 'https://play.google.com/store/apps/details?id=com.athena.driver',
        category: 'E-commerce & POS',
        h3: 'Athena Flowers',
        p: 'Saudi florist e-commerce app with same-day delivery, gift wrapping, and online/offline store sync.',
        tags: ['E-commerce', 'Cursor AI', 'Claude Code'],
      },
      {
        src: xtraplayer,
        link: 'https://www.instagram.com/xtraplayerindia/',
        category: 'Mobility & FinTech',
        h3: 'Xtraplayer',
        p: 'Live cricket scoring app with WebSocket updates and comprehensive extras management.',
        tags: ['WebSocket', 'Real-time', 'Sports'],
      },
      {
        src: freshBurger,
        link: 'https://joinmyne.com/',
        category: 'Mobility & FinTech',
        h3: 'MYNE',
        p: 'Financial super-app integrating banks, crypto wallets, and stocks with live net worth tracking.',
        tags: ['FinTech', 'Crypto', 'Banking'],
      },
      {
        src: pos,
        screenshots: [posShot1, posShot2, posShot3],
        landscapeShot: true,
        link: 'https://apps.apple.com/in/app/yelowsoftpos/id6736819385?l=ml',
        category: 'E-commerce & POS',
        h3: 'Yelowsoft POS',
        p: 'Solo-developed food-industry POS with stock management, order processing, and cart built from scratch.',
        tags: ['Solo Build', 'TypeScript', 'POS'],
      },
      {
        src: novocabs,
        screenshots: [novoShot1, novoShot2, novoShot3],
        link: 'https://play.google.com/store/apps/details?id=com.novocabs.user&hl=en_IN',
        category: 'Mobility & FinTech',
        h3: 'Novo – Cabs, Autos & Bikes',
        p: "Kashmir's fast, affordable ride-hailing app for cities across J&K with real-time booking and tracking.",
        tags: ['Ride Hailing', 'Redux', 'Maps'],
      },
      {
        src: an2cabs,
        screenshots: [an2Shot1, an2Shot2, an2Shot3],
        link: 'https://play.google.com/store/apps/details?id=com.dispatchan2.user&hl=en_IN',
        category: 'Mobility & FinTech',
        h3: 'an2 Cabs - Ride in style',
        p: 'Affordable ride-booking application with smooth live navigation and integrated payments.',
        tags: ['Ride App', 'Navigation', 'Payments'],
      },
      {
        src: hipsster,
        screenshots: [secureShot1, secureShot2, secureShot3],
        link: 'https://play.google.com/store/apps/details?id=nl.secure2go.addressregapp',
        category: 'Mobility & FinTech',
        h3: 'Secure2Go',
        p: 'Safety app for hazardous environments with personal alarm system and automatic man-down detection.',
        tags: ['Safety', 'IoT', 'Emergency'],
      },
      {
        src: poleasyLogo,
        link: 'https://www.linkedin.com/company/poleasy/',
        category: 'Mobility & FinTech',
        h3: 'PolEasy',
        p: 'Insurance platform streamlining policy management, quotes, and claims handling in one dashboard.',
        tags: ['Insurance', 'REST APIs', 'UI Design'],
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return moreProjects;
    return moreProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, moreProjects]);

  const activeIndex = hoveredIdx < filtered.length ? hoveredIdx : 0;
  const previewProject = filtered[activeIndex] || filtered[0];
  const previewIsLive = previewProject && previewProject.link && previewProject.link !== '#';
  const previewSlides = useMemo(() => {
    if (!previewProject) return [];
    const shots = previewProject.screenshots || [];
    if (shots.length === 0) return [{ type: 'logo', src: previewProject.src }];
    return [{ type: 'logo', src: previewProject.src }, ...shots.map((s) => ({ type: 'shot', src: s }))];
  }, [previewProject]);

  useEffect(() => {
    if (!isDesktop) return undefined;
    const urls = [
      ...FEATURED.flatMap((p) => [p.src, ...(p.screenshots || [])]),
      ...moreProjects.flatMap((p) => [p.src, ...(p.screenshots || [])]),
    ];
    urls.forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
    return undefined;
  }, [moreProjects, isDesktop]);

  useEffect(() => {
    if (!isDesktop || previewSlides.length <= 1) return undefined;
    const timer = setTimeout(() => {
      setShotIdx((prev) => (prev + 1) % previewSlides.length);
    }, 3200);
    return () => clearTimeout(timer);
  }, [shotIdx, previewSlides.length, activeIndex, isDesktop]);

  return (
    <section id="projects" className={styles.section}>
      <div className="sectionHeader">
        <span className="sectionEyebrow">Selected work · 2022 — 2026</span>
        <h2 className="sectionTitle">
          Apps I've <em>shipped</em>
        </h2>
        <p className="sectionSubtitle">
          17 live &amp; staging React Native applications across wellness, hospitality, AI dating, casting, EdTech, fintech, and mobility.
        </p>
      </div>

      {/* Stacked Featured Horizontal Editorial Cards */}
      <div className={styles.featuredList}>
        {FEATURED.map((item, idx) => (
          <motion.div
            key={item.title}
            className={styles.stickySlot}
            style={{ '--stack-index': idx }}
            initial={isDesktop ? { opacity: 0, y: 24 } : false}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={`${styles.featuredCard} ${styles[item.themeClass]}`}
              data-cursor="Open Case Study"
              onClick={() => setSelectedProject(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.cardTxt}>
                <div className={styles.cardTop}>
                  <img src={item.src} alt="" className={styles.miniIcon} loading="lazy" decoding="async" />
                  <span>{item.meta}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={styles.wins}>
                  {item.wins.map((w) => (
                    <span key={w.b}>
                      <b>{w.b}</b> {w.label}
                    </span>
                  ))}
                </div>

                {item.links && item.links.length > 0 ? (
                  <div className={styles.cardActions}>
                    {item.links.map((store) => (
                      <a
                        key={store.label}
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.storeBtn}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{store.label}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className={styles.comingSoonPill}>
                    <Clock size={14} />
                    <span>{item.cta || 'Coming soon'}</span>
                  </span>
                )}
              </div>

              <div className={styles.cardVis}>
                {item.screenshots && item.screenshots.length > 0 ? (
                  <AutoSlideShot logo={item.src} title={item.title} shots={item.screenshots} />
                ) : (
                  <div className={styles.phoneMockup}>
                    <div className={styles.phoneIsland} />
                    <div className={styles.phoneScreen}>
                      <img src={item.src} alt={`${item.title} preview`} loading="lazy" decoding="async" />
                      <span className={styles.phoneTitle}>{item.title}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive App Index + Sticky Live Phone Preview */}
      <div className={styles.moreWrap}>
        <div className={styles.moreHeader}>
          <div>
            <h3 className={styles.moreTitle}>
              More shipped <em>projects</em>
            </h3>
            <p className={styles.moreSub}>Hover any row to inspect — 13 more apps built across Techugo, Space-O, Elsner, Peerbits &amp; Ecosmob.</p>
          </div>

          <div className={styles.filters} role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setHoveredIdx(0);
                  }}
                  className={`${styles.filterBtn} ${isActive ? styles.filterActive : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.indexLayout}>
          {/* Left: Clean Editorial App Index List */}
          <div className={styles.indexList}>
            {filtered.map((project, idx) => {
              const isLive = project.link && project.link !== '#';
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <a
                  key={project.h3}
                  href={isLive ? project.link : undefined}
                  target={isLive ? '_blank' : undefined}
                  rel={isLive ? 'noopener noreferrer' : undefined}
                  onMouseEnter={() => { setHoveredIdx(idx); setShotIdx(0); }}
                  onFocus={() => { setHoveredIdx(idx); setShotIdx(0); }}
                  onClick={!isLive ? (e) => { e.preventDefault(); setHoveredIdx(idx); setShotIdx(0); } : undefined}
                  className={`${styles.indexRow} ${isActive ? styles.indexRowActive : ''}`}
                >
                  <span className={styles.indexNum}>{num}</span>
                  <img src={project.src} alt="" className={styles.rowIcon} loading="lazy" decoding="async" />
                  <div className={styles.rowText}>
                    <h4>{project.h3}</h4>
                    <span className={styles.rowMeta}>{project.category}</span>
                  </div>
                  <div className={styles.rowRight}>
                    {isLive ? (
                      <span className={styles.rowArrow} aria-label="Open live link">
                        <ArrowUpRight size={17} />
                      </span>
                    ) : (
                      <span className={styles.rowSoon}>
                        <Clock size={11} /> Soon
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>

          {/* Right: Sticky Live Interactive Phone Preview */}
          {previewProject && (
            <div className={styles.previewPane}>
              <div className={styles.previewCard}>
                <motion.div
                  key={previewProject.h3}
                  initial={{ opacity: 0.45, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.previewInner}
                >
                  {previewSlides.length > 1 ? (
                    <div className={styles.previewShotWrap}>
                      <div className={previewProject.landscapeShot ? styles.previewStackWide : styles.previewStack}>
                        {previewSlides.map((s, sIdx) => {
                          const isActive = (shotIdx % previewSlides.length) === sIdx;
                          return s.type === 'logo' ? (
                            <div
                              key="preview-logo"
                              className={`${styles.previewPhone} ${styles.stackItem} ${isActive ? styles.slideActive : ''}`}
                              aria-hidden={!isActive}
                            >
                              <div className={styles.previewIsland} />
                              <div className={styles.previewScreen}>
                                <img src={previewProject.src} alt={`${previewProject.h3} logo`} loading="eager" decoding="sync" />
                                <span className={styles.previewAppName}>{previewProject.h3}</span>
                              </div>
                            </div>
                          ) : (
                            <img
                              key={`preview-shot-${sIdx}`}
                              src={s.src}
                              alt={`${previewProject.h3} screenshot`}
                              className={`${previewProject.landscapeShot ? styles.previewShotWide : styles.previewShotImg} ${styles.stackItem} ${isActive ? styles.slideActive : ''}`}
                              loading="eager"
                              decoding="sync"
                              aria-hidden={!isActive}
                            />
                          );
                        })}
                      </div>
                      <div className={styles.featuredSlideNav}>
                        <button
                          type="button"
                          aria-label="Previous slide"
                          onClick={() => setShotIdx((prev) => (prev - 1 + previewSlides.length) % previewSlides.length)}
                          className={styles.navCircle}
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <div className={styles.shotDots}>
                          {previewSlides.map((_, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              aria-label={sIdx === 0 ? 'Show app logo' : `Show screenshot ${sIdx}`}
                              onClick={() => setShotIdx(sIdx)}
                              className={`${styles.shotDot} ${(shotIdx % previewSlides.length) === sIdx ? styles.shotDotActive : ''}`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          aria-label="Next slide"
                          onClick={() => setShotIdx((prev) => (prev + 1) % previewSlides.length)}
                          className={styles.navCircle}
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.previewPhone}>
                      <div className={styles.previewIsland} />
                      <div className={styles.previewScreen}>
                        <img src={previewProject.src} alt={previewProject.h3} />
                        <span className={styles.previewAppName}>{previewProject.h3}</span>
                      </div>
                    </div>
                  )}

                  <div className={styles.previewInfo}>
                    <span className={styles.previewCat}>{previewProject.category}</span>
                    <h4>{previewProject.h3}</h4>
                    <p>{previewProject.p}</p>
                    <div className={styles.previewTags}>
                      {previewProject.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {previewIsLive ? (
                      <a
                        href={previewProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.previewCta}
                      >
                        <span>Open live app</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className={styles.previewSoon}>
                        <Clock size={13} />
                        <span>Coming soon</span>
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export default Projects;
