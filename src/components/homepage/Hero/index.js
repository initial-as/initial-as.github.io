import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import CodeSpotlight from '@site/src/components/homepage/CodeSpotlight';
import styles from './styles.module.css';

export default function Hero() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.inner)}>
        <div className={styles.content}>
          <div className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true" />
            <span>Eksplorasi Teknologi &amp; Edukasi Terbuka</span>
          </div>

          <Heading as="h1" className={styles.title}>
            {siteConfig.title}
          </Heading>

          <p className={styles.tagline}>{siteConfig.tagline}</p>

          <p className={styles.desc}>
            Ruang terbuka tempat saya mendokumentasikan riset, pengajaran, dan pengalaman praktis
            seputar pemrograman, rekayasa perangkat lunak, administrasi sistem, dan keamanan siber.
          </p>

          <div className={styles.ctaGroup}>
            <Link
              className={clsx('button button--primary button--lg', styles.btnPrimary)}
              to="/docs/bahan-ajar/intro">
              Mulai Belajar{' '}
              <span className={styles.btnArrow} aria-hidden="true">
                &rarr;
              </span>
            </Link>
            <Link className={clsx('button button--link', styles.btnText)} to="/docs/tutorial/intro">
              Lihat Tutorial{' '}
              <span className={styles.btnArrow} aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </div>

        </div>
        <CodeSpotlight />
      </div>
    </header>
  );
}
