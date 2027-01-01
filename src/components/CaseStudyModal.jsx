import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Clock, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CaseStudyModal.module.css';

function CaseStudyModal({ project, onClose }) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setSlide(0);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const shots = project?.screenshots || [];
  const slides = project && shots.length > 0
    ? [{ type: 'logo', src: project.src }, ...shots.map((s) => ({ type: 'shot', src: s }))]
    : [];
  const hasShots = slides.length > 1;

  useEffect(() => {
    if (!hasShots) return undefined;
    const timer = setTimeout(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 3200);
    return () => clearTimeout(timer);
  }, [slide, hasShots, slides.length, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close case study">
              <X size={18} />
            </button>

            <div className={styles.left}>
              <div className={styles.meta}>
                <img src={project.src} alt="" className={styles.miniIcon} />
                <span>{project.meta}</span>
              </div>

              <h2 className={styles.title}>{project.title}</h2>
              <p className={styles.desc}>{project.description}</p>

              {project.highlights && (
                <div className={styles.section}>
                  <span className={styles.label}>What I built</span>
                  <ul className={styles.list}>
                    {project.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} className={styles.check} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.stack && (
                <div className={styles.section}>
                  <span className={styles.label}>Tech stack</span>
                  <div className={styles.chips}>
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className={styles.actions}>
                {project.links && project.links.length > 0 ? (
                  project.links.map((store) => (
                    <a
                      key={store.label}
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.storeBtn}
                    >
                      <span>{store.label}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  ))
                ) : (
                  <span className={styles.soonPill}>
                    <Clock size={14} />
                    <span>Coming soon to stores</span>
                  </span>
                )}
              </div>
            </div>

            <div className={styles.right} style={{ background: project.modalBg }}>
              {hasShots ? (
                <div className={styles.galleryWrap}>
                  <AnimatePresence mode="wait">
                    {slides[slide % slides.length].type === 'logo' ? (
                      <motion.div
                        key="modal-logo"
                        className={styles.phone}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -18 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className={styles.island} />
                        <div className={styles.screen}>
                          <img
                            src={project.src}
                            alt={`${project.title} logo`}
                            className={`${styles.screenImg} ${project.themeClass === 'cardDark' ? styles.screenImgWide : ''}`}
                          />
                          <div className={styles.screenCaption}>
                            <strong>{project.title}</strong>
                            <span>{project.screenSub || 'React Native App'}</span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.img
                        key={`modal-shot-${slide % slides.length}`}
                        src={slides[slide % slides.length].src}
                        alt={`${project.title} screenshot ${slide % slides.length}`}
                        className={styles.realShot}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -18 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </AnimatePresence>
                  <div className={styles.galleryNav}>
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span>
                      {(slide % slides.length) + 1} / {slides.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={() => setSlide((s) => (s + 1) % slides.length)}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className={styles.phone}>
                  <div className={styles.island} />
                  <div className={styles.screen}>
                    <img
                      src={project.src}
                      alt={`${project.title} screen`}
                      className={`${styles.screenImg} ${project.themeClass === 'cardDark' ? styles.screenImgWide : ''}`}
                    />
                    <div className={styles.screenCaption}>
                      <strong>{project.title}</strong>
                      <span>{project.screenSub || 'React Native App'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CaseStudyModal;
