import styles from './styles.module.css';

const TOPICS = ['Pemrograman', 'Administrasi Sistem/Server', 'Cybersecurity', 'Pengembangan Web'];

// Counts verified against docs/ at implementation time (see overhaul plan Fase 0).
const STATS = ['49 modul bahan ajar', '5 mata kuliah', '3 tutorial praktik'];

export default function TopicStrip() {
  return (
    <div className={styles.strip}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.topics}>
            <span className={styles.label}>Fokus kajian</span>
            {TOPICS.map((topic) => (
              <span key={topic} className={styles.topic}>
                {topic}
              </span>
            ))}
          </p>
          <p className={styles.stats}>
            {STATS.map((stat) => (
              <span key={stat} className={styles.stat}>
                {stat}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
