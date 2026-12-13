import {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Reveal from '@site/src/components/Reveal';
import styles from './styles.module.css';

const TABS = [
  {
    id: 'bahan-ajar',
    label: 'Bahan Ajar',
    intro:
      'Modul mata kuliah yang saya ampu, dari teori sampai praktikum. Pilih mata kuliah untuk melihat daftar modulnya di bilah sisi.',
    links: [
      {
        title: 'Pemrograman Berorientasi Objek',
        desc: 'Konsep objek, kelas, enkapsulasi, pewarisan, polimorfisme, dan abstraksi dengan Python.',
        href: '/docs/category/pemrograman-berorientasi-objek',
        count: '7 modul',
      },
      {
        title: 'Pemrograman Web Dasar',
        desc: 'HTML, CSS, JavaScript, PHP, dan integrasi database MySQL — teori dan praktik.',
        href: '/docs/category/pemrograman-web-dasar',
        count: '20 modul',
      },
      {
        title: 'Administrasi dan Pemeliharaan Sistem',
        desc: 'Peran administrator sistem: dari konsep dan DNS sampai monitoring dan troubleshooting server.',
        href: '/docs/category/administrasi-dan-pemeliharaan-sistem',
        count: '13 modul',
      },
      {
        title: 'Cybersecurity',
        desc: 'Modul praktikum keamanan sistem dan jaringan.',
        href: '/docs/category/cybersecurity',
        count: '7 modul',
      },
      {
        title: 'Sistem Operasi dan Perakitan Komputer',
        desc: 'Dasar sistem operasi dan perakitan komputer.',
        href: '/docs/category/sistem-operasi-dan-perakitan-komputer',
        count: '2 modul',
      },
    ],
  },
  {
    id: 'tutorial',
    label: 'Tutorial',
    intro: 'Panduan praktis langkah demi langkah yang bisa langsung dipraktikkan di laboratorium.',
    links: [
      {
        title: 'Membangun VPN Gateway dengan ZeroTier dan Auto-Failover di Raspberry Pi',
        desc: 'Routing, DNS, dan failover otomatis antara jaringan kabel dan Wi-Fi pada Debian 11.',
        href: '/docs/tutorial/Networking/tutorial-mengaktifkan-dan-menonaktifkan-gui-di-raspberry-raspbian',
      },
      {
        title: 'Mengaktifkan dan Menonaktifkan GUI pada Raspberry Pi OS',
        desc: 'Beralih antara antarmuka desktop dan CLI pada Raspbian.',
        href: '/docs/tutorial/Raspberry Pi/tutorial-mengaktifkan-dan-menonaktifkan-gui-di-raspberry-raspbian',
      },
      {
        title: 'Menjalankan Program Otomatis Saat Raspberry Pi Dinyalakan',
        desc: 'Auto start-up aplikasi GUI ketika Raspberry Pi melakukan booting.',
        href: '/docs/tutorial/Raspberry Pi/tutorial-menjalankan-program-secara-otomatis-ketika-raspberry-pi-dinyalakan',
      },
    ],
  },
  {
    id: 'blog',
    label: 'Blog',
    intro:
      'Refleksi personal seputar pengajaran, riset, dan eksplorasi teknologi — tempat saya menulis untuk terus belajar.',
    links: [
      {
        title: 'Baca semua tulisan',
        desc: 'Arsip lengkap catatan di blog.',
        href: '/blog',
      },
      {
        title: 'Jelajahi berdasarkan topik',
        desc: 'Telusuri tulisan berdasarkan tag.',
        href: '/blog/tags',
      },
    ],
  },
];

export default function ExploreTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  // Progressive enhancement: before mount (SSR / no JS) every panel is
  // visible and stacked; tab behaviour is layered on after mount.
  const [enhanced, setEnhanced] = useState(false);
  const tabRefs = useRef([]);

  useEffect(() => {
    setEnhanced(true);
  }, []);

  function selectTab(index, {focus = false} = {}) {
    setActiveIndex(index);
    if (focus) {
      tabRefs.current[index]?.focus();
    }
  }

  function onKeyDown(event) {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (activeIndex + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (activeIndex - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(nextIndex, {focus: true});
    }
  }

  return (
    <section className={styles.section} aria-label="Jelajahi konten">
      <div className="container">
        <div className={styles.header}>
          <Heading as="h2" className={styles.title}>
            Tiga pintu masuk utama
          </Heading>
        </div>

        <Reveal>
          <div
            className={styles.tabList}
            role="tablist"
            aria-label="Pilih kategori konten"
            onKeyDown={onKeyDown}>
            {TABS.map((tab, idx) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`explore-tab-${tab.id}`}
                aria-selected={idx === activeIndex}
                aria-controls={`explore-panel-${tab.id}`}
                tabIndex={enhanced && idx !== activeIndex ? -1 : 0}
                className={clsx(styles.tab, idx === activeIndex && styles.tabActive)}
                onClick={() => selectTab(idx)}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className={clsx(styles.panels, enhanced && styles.panelsStacked)}>
            {TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`explore-panel-${tab.id}`}
                  aria-labelledby={`explore-tab-${tab.id}`}
                  tabIndex={0}
                  inert={enhanced && !isActive ? true : undefined}
                  aria-hidden={enhanced && !isActive ? true : undefined}
                  className={clsx(
                    styles.panel,
                    isActive ? styles.panelActive : styles.panelInactive,
                  )}>
                  <p className={styles.panelIntro}>{tab.intro}</p>
                  <ul className={styles.rows}>
                    {tab.links.map((link) => (
                      <li key={link.href}>
                        <Link className={styles.row} to={link.href}>
                          <span className={styles.rowText}>
                            <span className={styles.rowTitle}>{link.title}</span>
                            <span className={styles.rowDesc}>{link.desc}</span>
                          </span>
                          {link.count && <span className={styles.rowCount}>{link.count}</span>}
                          <span className={styles.rowArrow} aria-hidden="true">
                            &rarr;
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
