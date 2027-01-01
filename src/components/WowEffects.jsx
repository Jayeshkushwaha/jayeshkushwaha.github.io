import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import styles from './WowEffects.module.css';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return <motion.div className={styles.progressBar} style={{ scaleX }} aria-hidden="true" />;
}

export function MarqueeStrip() {
  const items = [
    'React Native 0.88',
    'TypeScript',
    'AI Integrations',
    'VisionCamera',
    'Stripe & Razorpay',
    'Socket.IO',
    'In-App Purchases',
    'iOS & Android',
    '17 Shipped Apps',
    '7 Solo Builds',
  ];

  const row = [...items, ...items];

  return (
    <div className={styles.marqueeWrap} aria-label="Core capabilities ticker">
      <div className={styles.marqueeTrack}>
        {row.map((item, idx) => (
          <span key={`${item}-${idx}`} className={styles.marqueeItem}>
            <span className={styles.marqueeStar} aria-hidden="true">✦</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`${styles.cursor} ${label ? styles.cursorExpanded : ''}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
      aria-hidden="true"
    >
      {label && <span>{label}</span>}
    </div>
  );
}
