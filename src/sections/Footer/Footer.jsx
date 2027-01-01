import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import styles from './FooterStyles.module.css';

const EMAIL = 'jayeshkushwaha2000@gmail.com';

function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.card}>
        <span className="sectionEyebrow">Let's talk</span>
        <h2 className={styles.heading}>
          Have a mobile app idea? <em>Let's build it.</em>
        </h2>
        <p className={styles.sub}>
          Open to senior React Native opportunities, AI-powered mobile apps, and end-to-end product builds.
        </p>

        <div className={styles.actions}>
          <a href={`mailto:${EMAIL}`} className={styles.mailBtn}>
            <Mail size={17} />
            <span>{EMAIL}</span>
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className={styles.copyBtn}
            aria-label="Copy email address"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Copy email'}</span>
          </button>

          <div className={styles.socials}>
            <a
              href="https://www.linkedin.com/in/jayesh-kushwaha/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com/Jayeshkushwaha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Jayesh Kushwaha</span>
        <span>Built with React · Ahmedabad, India</span>
      </div>
    </footer>
  );
}

export default Footer;
