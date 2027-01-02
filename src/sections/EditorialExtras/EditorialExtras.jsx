import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Clock, Sparkles, Layers, Cpu, ShieldCheck, Smartphone, CreditCard, Zap } from 'lucide-react';
import CV from '../../assets/JayeshKushwaha_ReactNative_5YOE.pdf';
import styles from './EditorialExtras.module.css';

const PROCESS_STEPS = [
  {
    num: '01',
    phase: 'Architecture',
    icon: Layers,
    artifactLabel: 'Folder & state blueprint',
    artifactNote: 'feature/ → screens · api · store · hooks',
    title: 'Structure before code',
    text: 'I map navigation stacks, Zustand/Redux state, auth tokens, and API contracts early so features stay clean as apps scale.',
    tag: 'RN + TypeScript',
  },
  {
    num: '02',
    phase: 'Build & Native',
    icon: Smartphone,
    artifactLabel: 'Native integrations',
    artifactNote: 'VisionCamera · Stripe · Razorpay · IAP',
    title: 'Smooth, tactile UI',
    text: 'Pixel-accurate screens with native camera, face detection, deep linking, and seamless payment flows across iOS & Android.',
    tag: 'iOS & Android',
  },
  {
    num: '03',
    phase: 'Real-Time & AI',
    icon: Cpu,
    artifactLabel: 'Live pipelines',
    artifactNote: 'Socket.IO · FCM · Notifee · EN/FR/HI',
    title: 'Instant, smart UX',
    text: 'Live chat, calls, cricket scoring, push alerts, multi-language support, and AI face reading built to stay responsive on real devices.',
    tag: 'Real-Time + AI',
  },
  {
    num: '04',
    phase: 'Test & Ship',
    icon: ShieldCheck,
    artifactLabel: 'Release checklist',
    artifactNote: '50+ Jest tests · Crashlytics · Store builds',
    title: 'Ship with confidence',
    text: 'Automated tests, crash monitoring, and clean store deployments — delivering 17 live & staging apps, including 7 solo from scratch.',
    tag: 'Play & App Store',
  },
];

const NOW_LINES = [
  'Building AI-powered apps @ Techugo.',
  'Shipping RN 0.88 & VisionCamera flows.',
  'Crafting Stripe, Razorpay & IAP systems.',
  'Open to senior React Native roles.',
];

function LiveTypeStatus() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(NOW_LINES[0]);

  useEffect(() => {
    let charIdx = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = NOW_LINES[index];
      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 42);
      } else {
        charIdx -= 1;
        setText(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          setIndex((prev) => (prev + 1) % NOW_LINES.length);
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, 22);
      }
    };

    charIdx = NOW_LINES[index].length;
    timer = setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <p className={styles.typedText}>
      {text}
      <span className={styles.caret} aria-hidden="true" />
    </p>
  );
}

function SpotlightCard({ className = '', children }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      className={`${styles.bentoCard} ${styles.spotlight} ${className}`}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

function LiveClock() {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime('IST');
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.clockTime}>
      <span>{time}</span>
      <small>IST</small>
    </div>
  );
}

const STATEMENT_WORDS = [
  { text: 'Five' }, { text: 'years' }, { text: 'inside' },
  { text: 'real-time', accent: true }, { text: 'apps,', accent: true },
  { text: 'payment' }, { text: 'flows,' }, { text: 'and' },
  { text: 'AI-powered', accent: true }, { text: 'mobile' }, { text: 'builds' },
  { text: 'taught' }, { text: 'me' }, { text: 'one' }, { text: 'thing:' },
  { text: 'the' }, { text: 'best' }, { text: 'engineering' },
  { text: 'gets' }, { text: 'out' }, { text: 'of' }, { text: 'the' }, { text: 'way.' },
  { text: 'Fast' }, { text: 'launches,' }, { text: 'clean' }, { text: 'states,' },
  { text: 'zero' }, { text: 'flakiness' }, { text: '—' },
  { text: 'so' }, { text: 'users' }, { text: 'simply' }, { text: 'enjoy' }, { text: 'the' }, { text: 'app.', accent: true },
];

function RevealWord({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`${styles.revealWord} ${word.accent ? styles.revealAccent : ''}`}
    >
      {word.text}
    </motion.span>
  );
}

function StatementSection() {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 768px)').matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  if (isMobile) {
    return (
      <section ref={ref} className={styles.statement} aria-label="Engineering philosophy">
        <div className={styles.statementInner}>
          <span className={styles.statementEyebrow}>— Philosophy · 5+ Years in Production</span>
          <motion.p
            className={styles.statementText}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {STATEMENT_WORDS.map((word, idx) => (
              <span
                key={`${word.text}-${idx}`}
                className={`${styles.revealWord} ${word.accent ? styles.revealAccent : ''}`}
              >
                {word.text}
              </span>
            ))}
          </motion.p>
        </div>
      </section>
    );
  }

  return <DesktopStatementSection />;
}

function DesktopStatementSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.4'],
  });

  return (
    <section ref={ref} className={styles.statement} aria-label="Engineering philosophy">
      <div className={styles.statementInner}>
        <span className={styles.statementEyebrow}>— Philosophy · 5+ Years in Production</span>
        <p className={styles.statementText}>
          {STATEMENT_WORDS.map((word, idx) => {
            const start = idx / STATEMENT_WORDS.length;
            const end = Math.min(1, start + 1.6 / STATEMENT_WORDS.length);
            return (
              <RevealWord
                key={`${word.text}-${idx}`}
                word={word}
                range={[start, end]}
                progress={scrollYProgress}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}

function EditorialExtras() {
  return (
    <>
      {/* ═══ STATEMENT (Scroll-linked word-by-word reveal) ═══ */}
      <StatementSection />

      {/* ═══ BENTO ═══ */}
      <section id="more" className={styles.bentoSec}>
        <div className="sectionHeader">
          <span className="sectionEyebrow">Snapshot</span>
          <h2 className="sectionTitle">
            Beyond the <em>codebase</em>
          </h2>
          <p className="sectionSubtitle">
            Impact measured across shipped apps, current focus, local time, and resume.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {/* Impact Card (wide mint hero card with spotlight & big serif numbers) */}
          <SpotlightCard className={`${styles.impactCard} ${styles.span2}`}>
            <span className={styles.bentoLabel}>Impact, measured</span>
            <div className={styles.impactNumbers}>
              <div>
                <b>17</b>
                <span>live &amp; staging apps across 7+ industries</span>
              </div>
              <div>
                <b>7</b>
                <span>solo builds engineered from scratch</span>
              </div>
              <div>
                <b>50+</b>
                <span>Jest test files written on Match Geni</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Now Card (bold dark card with live typing status) */}
          <SpotlightCard className={styles.nowCard}>
            <span className={styles.bentoLabel}>
              <i className={styles.liveDot} aria-hidden="true" /> Right now
            </span>
            <LiveTypeStatus />
          </SpotlightCard>

          {/* Resume Card (warm paper with clean peeking CV sheet) */}
          <SpotlightCard className={styles.resumeCard}>
            <div className={styles.cvSheet} aria-hidden="true">
              <div className={styles.cvHead}>
                <span className={styles.cvDot} />
                <span className={styles.cvNameBar} />
              </div>
              <i className={styles.cvSub} />
              <div className={styles.cvDivider} />
              <i /><i className={styles.cvShort} />
              <div className={styles.cvDivider} />
              <i /><i className={styles.cvMed} /><i className={styles.cvShort} />
            </div>
            <span className={styles.bentoLabel}>Resume · PDF</span>
            <h3>Full career,<br /><em>one clean</em> PDF</h3>
            <p className={styles.bentoNote}>5+ years from Ecosmob to Techugo — 17 apps, stack &amp; impact.</p>
            <a
              href={CV}
              download="JayeshKushwaha_ReactNative_5YOE.pdf"
              className={styles.dlBtn}
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
          </SpotlightCard>

          {/* Local Time Card (wide sunset card with glowing sun orb & live seconds) */}
          <SpotlightCard className={`${styles.clockCard} ${styles.span2}`}>
            <div className={styles.sunOrb} aria-hidden="true" />
            <span className={styles.bentoLabel}>
              <Clock size={13} /> Local time
            </span>
            <LiveClock />
            <p className={styles.bentoNote}>
              Ahmedabad, India · UTC+5:30. Comfortable overlapping with EU &amp; US product teams.
            </p>
          </SpotlightCard>

          {/* Core Toolkit Card (structured grouped editorial strip) */}
          <SpotlightCard className={`${styles.toolkitCard} ${styles.span3}`}>
            <div className={styles.tkTop}>
              <span className={styles.bentoLabel}>
                <Sparkles size={13} /> Daily toolkit
              </span>
              <span className={styles.tkCount}>15 core tools shipped in production</span>
            </div>

            <div className={styles.tkGroups}>
              <div className={styles.tkGroup}>
                <span className={styles.tkGroupTitle}>
                  <Smartphone size={13} /> Mobile &amp; Core
                </span>
                <div className={styles.miniPills}>
                  {['React Native 0.88', 'TypeScript', 'Zustand', 'Redux', 'VisionCamera'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.tkGroup}>
                <span className={styles.tkGroupTitle}>
                  <Zap size={13} /> Real-Time &amp; AI
                </span>
                <div className={styles.miniPills}>
                  {['Socket.IO', 'Firebase', 'FCM / Notifee', 'Cursor AI', 'Claude Code'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.tkGroup}>
                <span className={styles.tkGroupTitle}>
                  <CreditCard size={13} /> Payments &amp; Quality
                </span>
                <div className={styles.miniPills}>
                  {['Stripe', 'Razorpay', 'Apple / Google IAP', 'i18next', 'Jest'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* ═══ PROCESS ═══ */}
      <section id="process" className={styles.processSec}>
        <div className="sectionHeader">
          <span className="sectionEyebrow">Process</span>
          <h2 className="sectionTitle">
            How I <em>ship</em>
          </h2>
          <p className="sectionSubtitle">
            The same four moves on every mobile product — from blank repo to App Store &amp; Play Store release.
          </p>
        </div>

        <div className={styles.processGrid}>
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.num}
                className={styles.stepCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className={styles.stepHead}>
                  <span className={styles.stepNum}>{step.num}</span>
                  <span className={styles.stepPhase}>{step.phase}</span>
                </div>

                <div className={styles.artifact}>
                  <div className={styles.artifactTop}>
                    <Icon size={14} />
                    <span>{step.artifactLabel}</span>
                  </div>
                  <code>{step.artifactNote}</code>
                </div>

                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <span className={styles.stepTag}>{step.tag}</span>
              </motion.article>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default EditorialExtras;
