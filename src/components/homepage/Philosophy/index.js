import Reveal from '@site/src/components/Reveal';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const PRINCIPLES = [
  {
    title: 'Peran Sebagai Pendidik',
    text: 'Sebagai seorang dosen, saya berupaya mengurai materi-materi teknologi yang kompleks agar lebih mudah dipahami—menghadirkan kurikulum yang terstruktur, praktis, dan dapat langsung diterapkan oleh mahasiswa maupun pembelajar mandiri.',
  },
  {
    title: 'Menulis untuk Belajar',
    text: 'Saya percaya bahwa menulis adalah cara terbaik memperdalam pemahaman. Mendokumentasikan apa yang dipelajari—dari pengalaman mengajar hingga eksperimen laboratorium—membantu menyusun pemikiran sekaligus memberi manfaat bagi orang lain.',
  },
  {
    title: 'Materi Teruji & Aplikatif',
    text: 'Bukan sekadar konsep teoretis, setiap panduan disiapkan dengan pendekatan eksperimental yang dapat langsung diuji coba. Menghubungkan dasar akademis dengan kebutuhan nyata di lapangan industri.',
  },
];

export default function Philosophy() {
  return (
    <section className={styles.section} aria-label="Filosofi dan Pendekatan">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.header}>
            <Heading as="h2" className={styles.title}>
              Menyederhanakan Kompleksitas, Memperdalam Pemahaman
            </Heading>
            <p className={styles.subtitle}>
              Tiga prinsip utama yang melandasi setiap bahan ajar dan modul praktikum di situs ini.
            </p>
          </div>

          <ul className={styles.list}>
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70} as="li" className={styles.item}>
                <Heading as="h3" className={styles.itemTitle}>
                  {item.title}
                </Heading>
                <p className={styles.itemText}>{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
