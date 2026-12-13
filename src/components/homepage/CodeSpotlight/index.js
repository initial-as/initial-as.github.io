import styles from './styles.module.css';

/**
 * Static excerpt from docs/bahan-ajar/pbo/6-polimorfisme.mdx (lines 50-57).
 * Chrome (dots, filename) is decorative and non-interactive.
 */
export default function CodeSpotlight() {
  return (
    <section className={styles.panel} aria-label="Cuplikan kode Python dari modul Polimorfisme">
      <div className={styles.titlebar} aria-hidden="true">
        <span className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
        <span className={styles.filename}>polimorfisme.py</span>
      </div>

      <pre
        className={styles.code}
        tabIndex={0}
        aria-label="Kode Python: kelas Hewan dengan metode bersuara, contoh polimorfisme. Dapat digulir secara horizontal.">
        <code>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">1</span>
            <span>
              <span className={styles.kw}>class</span> <span className={styles.type}>Hewan</span>:
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">2</span>
            <span>
              {'    '}
              <span className={styles.kw}>def</span> <span className={styles.fn}>__init__</span>(
              <span className={styles.prop}>self</span>, nama):
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">3</span>
            <span>
              {'        '}
              <span className={styles.prop}>self</span>.nama = nama
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">4</span>
            <span>{'    '}</span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">5</span>
            <span>
              {'    '}
              <span className={styles.kw}>def</span> <span className={styles.fn}>bersuara</span>(
              <span className={styles.prop}>self</span>{'): '}
              <span className={styles.comment}># Metode umum</span>
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineNo} aria-hidden="true">6</span>
            <span>
              {'        '}
              <span className={styles.fn}>print</span>(
              <span className={styles.str}>f"</span>
              {'{'}
              <span className={styles.prop}>self</span>.nama
              {'}'}
              <span className={styles.str}>{' mengeluarkan suara yang umum."'}</span>
              )
            </span>
          </span>
        </code>
      </pre>

      <div className={styles.statusbar} aria-hidden="true">
        <span>main</span>
        <span>Python</span>
        <span>Ln 6, Col 9</span>
      </div>
    </section>
  );
}
