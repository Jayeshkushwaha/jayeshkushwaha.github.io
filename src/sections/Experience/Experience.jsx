import styles from './ExperienceStyles.module.css';
import ExperienceCard from '../../common/ExperienceCard';
import techugoLogo from '../../assets/companies/techugo.svg';
import spaceoLogo from '../../assets/companies/spaceo.png';
import elsnerLogo from '../../assets/companies/elsner.svg';
import peerbitsLogo from '../../assets/companies/peerbits.png';
import ecosmobLogo from '../../assets/companies/ecosmob.png';

function Experience() {
  const experiences = [
    {
      link: 'https://www.techugo.com/',
      company: 'Techugo',
      logo: techugoLogo,
      wideLogo: true,
      role: 'Software Developer',
      duration: 'Nov 2025 — Present',
      description:
        'Building AI-powered React Native & TypeScript apps (Nuvani, Gilligans, Match Geni, The Actors League, Domino & Mock Warrior). Shipping real-time chat/calls, VisionCamera, IAP, Stripe & Razorpay integrations.',
      highlights: ['React Native', 'AI Apps', 'VisionCamera', 'Stripe & Razorpay'],
    },
    {
      link: 'https://www.spaceotechnologies.com/',
      company: 'Space-O Technologies',
      logo: spaceoLogo,
      role: 'Software Engineer',
      duration: 'Apr 2025 — Aug 2025',
      description:
        'Enhanced Athena Flowers e-commerce mobile app originally scaffolded with Bolt AI. Delivered new features, bug fixes, and UX polish using Cursor AI & Claude Code.',
      highlights: ['E-commerce', 'Cursor AI', 'Claude Code'],
    },
    {
      link: 'https://www.elsner.com/',
      company: 'Elsner Technologies Pvt. Ltd.',
      logo: elsnerLogo,
      wideLogo: true,
      role: 'Associate Software Developer',
      duration: 'Jul 2024 — Jan 2025',
      description:
        'Contributed to live Builder.ai products including Xtraplayer, MYNE, and Secure2Go. Focused on WebSockets, fintech integrations, and performance optimization.',
      highlights: ['Builder.ai', 'WebSockets', 'FinTech'],
    },
    {
      link: 'https://www.peerbits.com/',
      company: 'Peerbits',
      logo: peerbitsLogo,
      role: 'Software Developer',
      duration: 'Feb 2023 — May 2024',
      description:
        'Solo-developed Yelowsoft POS from scratch for the food industry and contributed to ride-hailing apps Novo Cabs & an2 Cabs. Owned debugging, stability & core flows.',
      highlights: ['Solo Build', 'Ride-Hailing', 'POS'],
    },
    {
      link: 'https://www.ecosmob.com/',
      company: 'Ecosmob Technologies',
      logo: ecosmobLogo,
      role: 'Software Engineer',
      duration: 'Jan 2022 — Jan 2023',
      description:
        'Developed cross-platform Android & iOS applications using React Native, including PolEasy insurance app. Designed responsive UI layouts and integrated RESTful APIs.',
      highlights: ['Cross-Platform', 'REST APIs', 'UI/UX'],
    },
  ];

  return (
    <section id="experience" className={styles.section}>
      <div className="sectionHeader">
        <span className="sectionEyebrow">Experience · 2022 — Present</span>
        <h2 className="sectionTitle">
          Where I've <em>worked</em>
        </h2>
        <p className="sectionSubtitle">
          Five+ years partnering with product teams and agencies to ship reliable mobile software.
        </p>
      </div>

      <div className={styles.list}>
        {experiences.map((exp, idx) => (
          <ExperienceCard
            key={exp.company}
            index={String(idx + 1).padStart(2, '0')}
            link={exp.link}
            company={exp.company}
            logo={exp.logo}
            wideLogo={exp.wideLogo}
            role={exp.role}
            duration={exp.duration}
            description={exp.description}
            highlights={exp.highlights}
          />
        ))}
      </div>
    </section>
  );
}

export default Experience;
