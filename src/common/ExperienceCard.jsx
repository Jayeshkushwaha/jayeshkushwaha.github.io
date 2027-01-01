import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import styles from '../sections/Experience/ExperienceStyles.module.css';

function ExperienceCard({ index, link, company, logo, wideLogo, role, duration, description, highlights = [] }) {
  return (
    <motion.article
      className={styles.row}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" className={styles.rowLink}>
        <div className={styles.metaCol}>
          {logo ? (
            <div className={`${styles.logoBox} ${wideLogo ? styles.logoBoxWide : ''}`}>
              <img src={logo} alt={`${company} logo`} loading="lazy" />
            </div>
          ) : (
            index && <span className={styles.indexNum}>{index}</span>
          )}
          <span className={styles.duration}>{duration}</span>
        </div>

        <div className={styles.bodyCol}>
          <div className={styles.top}>
            <h3>
              <span>{company}</span>
              <ArrowUpRight size={18} className={styles.arrow} />
            </h3>
            {role && <span className={styles.role}>{role}</span>}
          </div>
          <p className={styles.description}>{description}</p>
          {highlights.length > 0 && (
            <div className={styles.pills}>
              {highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          )}
        </div>
      </a>
    </motion.article>
  );
}

export default ExperienceCard;
