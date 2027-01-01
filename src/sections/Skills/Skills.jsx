import { motion } from 'framer-motion';
import styles from './SkillsStyles.module.css';

function Skills() {
  const skillsData = [
    {
      num: '01',
      category: 'Mobile & Core',
      tone: 'toneWarm',
      skills: ['React Native', 'TypeScript', 'JavaScript', 'Redux', 'Zustand', 'VisionCamera'],
    },
    {
      num: '02',
      category: 'Backend & Real-Time',
      tone: 'toneCool',
      skills: ['REST APIs', 'Socket.IO', 'WebSocket', 'Firebase', 'FCM / Notifee', 'Node.js', 'GraphQL'],
    },
    {
      num: '03',
      category: 'Payments & Global',
      tone: 'toneMint',
      skills: ['Stripe', 'Razorpay', 'In-App Purchases', 'i18next', 'Deep Linking', 'OTP / Social Auth'],
    },
    {
      num: '04',
      category: 'Tooling & Craft',
      tone: 'toneInk',
      skills: ['Cursor AI', 'Claude Code', 'Jest Testing', 'Git / GitHub', 'Bitbucket', 'Crashlytics'],
    },
  ];

  return (
    <section id="skills" className={styles.section}>
      <div className="sectionHeader">
        <span className="sectionEyebrow">Capabilities</span>
        <h2 className="sectionTitle">
          Tools &amp; <em>stack</em>
        </h2>
        <p className="sectionSubtitle">
          Everything I reach for to take a mobile product from blank repo to App Store &amp; Play Store release.
        </p>
      </div>

      <div className={styles.grid}>
        {skillsData.map((group, idx) => (
          <motion.div
            key={group.category}
            className={`${styles.card} ${styles[group.tone]}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.cardTop}>
              <span className={styles.num}>{group.num}</span>
              <h3 className={styles.cardTitle}>{group.category}</h3>
            </div>
            <div className={styles.chips}>
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
