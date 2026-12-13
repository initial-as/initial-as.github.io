import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/homepage/Hero';
import TopicStrip from '@site/src/components/homepage/TopicStrip';
import ExploreTabs from '@site/src/components/homepage/ExploreTabs';
import Philosophy from '@site/src/components/homepage/Philosophy';
import BottomCta from '@site/src/components/homepage/BottomCta';

export default function Home() {
  return (
    <Layout
      title="Beranda"
      description="Situs ini adalah ruang sederhana tempat saya menulis, mengajar, dan terus belajar seputar pemrograman, jaringan komputer, dan pendidikan teknologi informasi.">
      <Hero />
      <TopicStrip />
      <main>
        <ExploreTabs />
        <Philosophy />
        <BottomCta />
      </main>
    </Layout>
  );
}
