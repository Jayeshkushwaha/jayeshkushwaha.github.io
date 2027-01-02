import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../common/ThemeContext';
import profileImage from '../assets/avatar-thumb.jpg';
import styles from './Navbar.module.css';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.brand}>
          <img src={profileImage} alt="" className={styles.avatar} width="32" height="32" />
          <span className={styles.brandText}>
            <strong>Jayesh Kushwaha</strong>
            <small>React Native Developer</small>
          </span>
        </a>

        <nav className={styles.links} aria-label="Primary navigation">
          <a href="#projects">Work</a>
          <a href="#more">About</a>
          <a href="#process">Process</a>
          <a href="#experience">Experience</a>
        </nav>

        <div className={styles.right}>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <a href="#footer" className={styles.cta}>
            <span>Let's talk</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
