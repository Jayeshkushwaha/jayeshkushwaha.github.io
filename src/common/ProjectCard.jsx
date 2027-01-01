import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import styles from '../sections/Projects/ProjectsStyles.module.css';

function ProjectCard({ index, src, link, h3, p, tags = [], category }) {
  const [imageError, setImageError] = useState(false);
  const isLive = Boolean(link && link !== '#');
  const num = index ? String(index).padStart(2, '0') : null;

  return (
    <motion.article
      className={styles.tile}
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      data-cursor={isLive ? 'Visit' : 'Soon'}
    >
      <a
        href={isLive ? link : undefined}
        target={isLive ? '_blank' : undefined}
        rel={isLive ? 'noopener noreferrer' : undefined}
        className={styles.tileLink}
        onClick={!isLive ? (e) => e.preventDefault() : undefined}
        style={{ cursor: isLive ? 'pointer' : 'default' }}
      >
        <div className={styles.tileMedia}>
          {num && <span className={styles.tileNum}>{num}</span>}
          {!imageError ? (
            <img
              src={src}
              alt={`${h3} preview`}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <span className={styles.fallback}>No preview</span>
          )}
          {isLive ? (
            <span className={styles.liveDot} title="Live link">
              <ArrowUpRight size={14} />
            </span>
          ) : (
            <span className={styles.soonBadge}>
              <Clock size={11} />
              <span>Coming soon</span>
            </span>
          )}
        </div>

        <div className={styles.tileBody}>
          <span className={styles.tileCat}>{category}</span>
          <h4>{h3}</h4>
          <p>{p}</p>
          <div className={styles.tileFooter}>
            {tags.length > 0 && (
              <div className={styles.tileTags}>
                {tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </a>
    </motion.article>
  );
}

export default ProjectCard;
