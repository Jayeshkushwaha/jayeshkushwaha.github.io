import { useState } from 'react';
import { Download, ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import styles from './HeroStyles.module.css';
import CV from '../../assets/JayeshKushwaha_ReactNative_5YOE.pdf';
import profileImage from '../../assets/avatar-thumb.jpg';
import nuvani from '../../assets/nuvani.png';
import gilligans from '../../assets/gilligans.png';
import matchgeni from '../../assets/matchgeni.png';
import actorleague from '../../assets/actorleague.png';
import domino from '../../assets/domino.png';
import aiDating from '../../assets/ai_dating.png';
import athenaFlowers from '../../assets/athena_flowers.webp';
import freshBurger from '../../assets/fresh-burger.png';
import pos from '../../assets/pos.png';
import novocabs from '../../assets/novocabs.webp';

const STRIP_CARDS = [
  { src: nuvani, label: 'Nuvani', rot: '-3deg', bg: '#201547', dark: true },
  { src: gilligans, label: 'Gilligans', rot: '2.5deg', bg: '#ea580c', dark: true },
  { src: actorleague, label: 'The Actors League', rot: '-2deg', bg: '#0c0b10', dark: true, wide: true },
  { src: matchgeni, label: 'Match Geni', rot: '3deg', bg: '#fde6ec', dark: false },
  { src: domino, label: 'Domino Apps', rot: '-2.5deg', bg: '#eef2ff', dark: false },
  { src: athenaFlowers, label: 'Athena Flowers', rot: '2deg', bg: '#f8fafc', dark: false },
  { src: freshBurger, label: 'MYNE FinTech', rot: '-3deg', bg: '#0f172a', dark: true },
  { src: aiDating, label: 'AI Dating', rot: '2.5deg', bg: '#fdf2f8', dark: false },
  { src: pos, label: 'Yelowsoft POS', rot: '-2deg', bg: '#fff7ed', dark: false },
  { src: novocabs, label: 'Novo Cabs', rot: '3deg', bg: '#eff6ff', dark: false },
];

function Hero() {
  const [imageError, setImageError] = useState(false);
  const stripLoop = [...STRIP_CARDS, ...STRIP_CARDS];

  return (
    <section id="hero" className={styles.hero} role="banner">
      <div className={styles.aurora} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className={styles.inner}>
        {/* Top meta bar */}
        <div className={styles.meta}>
          <span className={styles.live}>
            <i aria-hidden="true" />
            <span>Open to senior React Native roles</span>
          </span>
          <span>
            Based in <b>Ahmedabad, India</b> · 5+ YOE
          </span>
        </div>

        {/* Handwritten greeting with tilted avatar */}
        <div className={styles.hi}>
          <img
            src={
              imageError
                ? 'https://ui-avatars.com/api/?name=Jayesh+Kushwaha&size=200&background=14140F&color=FAF9F6&bold=true'
                : profileImage
            }
            alt="Jayesh Kushwaha"
            width="58"
            height="58"
            decoding="async"
            onError={() => setImageError(true)}
          />
          <span>
            Hi, I'm Jayesh <span className={styles.wave} aria-hidden="true">👋</span>
          </span>
        </div>

        {/* Huge editorial display headline with animated rise, marker highlight & inline app icons */}
        <h1 className={styles.title}>
          <span className={styles.ln}>
            <span>
              Mobile <span className={styles.mark}>engineer</span>
            </span>
          </span>
          <span className={styles.ln}>
            <span>
              turning{' '}
              <a href="#projects" className={styles.chipIcons} aria-label="View featured apps">
                <img src={nuvani} alt="Nuvani" />
                <img src={gilligans} alt="Gilligans" />
                <img src={matchgeni} alt="Match Geni" />
                <img src={actorleague} alt="The Actors League" />
              </a>{' '}
              ideas
            </span>
          </span>
          <span className={styles.ln}>
            <span>
              into <em>shipped</em> apps.
            </span>
          </span>
        </h1>

        {/* Bio + CTAs + inline stats row */}
        <div className={styles.row}>
          <p className={styles.bio}>
            React Native &amp; TypeScript developer with <b>5+ years</b> crafting fast, reliable iOS &amp; Android apps. Currently building <b>AI-powered mobile products</b> at{' '}
            <a href="https://www.techugo.com/" target="_blank" rel="noopener noreferrer">
              Techugo
            </a>{' '}
            — spanning wellness, hospitality, dating, casting, EdTech &amp; fintech.
          </p>

          <div className={styles.side}>
            <div className={styles.stats}>
              <div>
                <b>5+</b>
                <span>years shipping<br />React Native</span>
              </div>
              <div>
                <b>17</b>
                <span>live &amp; staging<br />apps delivered</span>
              </div>
              <div>
                <b>7</b>
                <span>built solo<br />from scratch</span>
              </div>
            </div>

            <div className={styles.cta}>
              <a href="#projects" className={styles.primaryBtn}>
                <span>Explore work</span>
                <ArrowDownRight size={16} />
              </a>
              <a
                href={CV}
                download="JayeshKushwaha_ReactNative_5YOE.pdf"
                className={styles.secondaryBtn}
              >
                <Download size={15} />
                <span>Resume</span>
              </a>
              <div className={styles.socials}>
                <a
                  href="https://www.linkedin.com/in/jayesh-kushwaha/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://github.com/Jayeshkushwaha"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href="mailto:jayeshkushwaha2000@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tilted App Showcase Strip */}
      <div className={styles.strip} aria-label="Showcase of shipped apps">
        <div className={styles.stripTrack}>
          {stripLoop.map((card, i) => (
            <a
              key={`${card.label}-${i}`}
              href="#projects"
              className={`${styles.sc} ${card.wide ? styles.scWide : ''} ${card.dark ? styles.scDark : ''}`}
              style={{ '--r': card.rot, background: card.bg }}
            >
              <img src={card.src} alt={card.label} loading={i < 6 ? 'eager' : 'lazy'} decoding="async" />
              <span className={styles.scTag}>{card.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
