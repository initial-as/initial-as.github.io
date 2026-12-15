import styles from './styles.module.css';

/**
 * Decorative terminal session mirroring this site's own pipeline
 * (Docusaurus build, then push for GitHub Pages). Chrome (dots, title,
 * status bar) is decorative and non-interactive.
 */
export default function CodeSpotlight() {
  return (
    <section className={styles.panel} aria-label="Sesi terminal: build dan rilis situs">
      <div className={styles.titlebar} aria-hidden="true">
        <span className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
        <span className={styles.filename}>bash — aulia@kali</span>
      </div>

      <pre
        className={styles.code}
        tabIndex={0}
        aria-label="Transkrip terminal: masuk ke folder catatan-aulia, menjalankan npm run build lalu git push, build selesai tanpa error, dan GitHub Pages merilis otomatis. Dapat digulir secara horizontal.">
        <code>
          <span className={styles.line}>
            <span>
              <span className={styles.prompt}>aulia@kali</span>:
              <span className={styles.path}>~</span>{' '}
              <span className={styles.sym}>$</span>{' '}
              <span className={styles.cmd}>cd</span> catatan-aulia
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.prompt}>aulia@kali</span>:
              <span className={styles.path}>~/catatan-aulia</span>{' '}
              <span className={styles.sym}>$</span>{' '}
              <span className={styles.cmd}>npm</span> run build{' '}
              <span className={styles.op}>{'&&'}</span>{' '}
              <span className={styles.cmd}>git</span> push
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.ok}>✔</span> Client{'              '}
              <span className={styles.num}>1.82</span>
              <span className={styles.dim}> s</span>
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.ok}>✔</span> SSG{'                 '}
              <span className={styles.num}>0.61</span>
              <span className={styles.dim}> s  (18 halaman)</span>
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.ok}>✔</span> search-index.json{'   '}
              <span className={styles.num}>124</span>
              <span className={styles.dim}> KB</span>
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.ok}>✔</span> build selesai —{' '}
              <span className={styles.num}>0</span> error,{' '}
              <span className={styles.num}>0</span> peringatan
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.arrow}>→</span>{' '}
              <span className={styles.url}>
                github.com/initial-as/initial-as.github.io
              </span>
            </span>
          </span>
          <span className={styles.line}>
            <span>
              <span className={styles.prompt}>aulia@kali</span>:
              <span className={styles.path}>~/catatan-aulia</span>{' '}
              <span className={styles.sym}>$</span>{' '}
              <span className={styles.cursor}>█</span>
            </span>
          </span>
        </code>
      </pre>

      <div className={styles.statusbar} aria-hidden="true">
        <span>main</span>
        <span>bash</span>
        <span className={styles.exit}>exit 0</span>
      </div>
    </section>
  );
}
