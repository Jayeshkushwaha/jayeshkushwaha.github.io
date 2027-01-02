import { useState, useEffect, useRef } from 'react';
import styles from './ScrollToTop.module.css';

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const ringRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (ringRef.current) {
        ringRef.current.style.setProperty('--scroll-pct', `${progress}%`);
      }

      const shouldShow = scrollTop > 300;
      if (shouldShow !== visibleRef.current) {
        visibleRef.current = shouldShow;
        setIsVisible(shouldShow);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`${styles.scrollToTop} ${isVisible ? styles.visible : styles.hidden}`}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
    >
      <div
        ref={ringRef}
        className={styles.progressRing}
      />
      <div className={styles.innerButton}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.arrow}
          aria-hidden="true"
        >
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </div>
    </button>
  );
}

export default ScrollToTop;
