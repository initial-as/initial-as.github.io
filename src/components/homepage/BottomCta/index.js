import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Reveal from '@site/src/components/Reveal';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export default function BottomCta() {
  return (
    <section className={styles.section} aria-label="Aksi Selanjutnya">
      <div className="container">
        <Reveal>
          <div className={styles.strip}>
            <div className={styles.text}>
              <p className={styles.kicker}>Terbuka untuk kolaborasi &amp; diskusi akademik</p>
              <Heading as="h2" className={styles.title}>
                Terhubung dengan Saya
              </Heading>
              <p className={styles.desc}>
                Baik untuk sekadar menyapa, berdiskusi seputar pemrograman dan jaringan, maupun
                membicarakan kolaborasi akademik, jangan ragu untuk menghubungi saya.
              </p>
            </div>
            <div className={styles.actions}>
              <Link
                className={clsx('button button--primary', styles.btn)}
                to="mailto:aulia.aziz@ar-raniry.ac.id">
                Hubungi Saya{' '}
                <span className={styles.btnArrow} aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <Link
                className={clsx('button button--secondary', styles.btn, styles.btnSecondary)}
                to="/blog">
                Kunjungi Blog
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
