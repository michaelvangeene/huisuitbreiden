import { notFound } from 'next/navigation';
import { regions } from '@/data/regions';
import { Button } from '@/components/ui/Button/Button';
import { TrustBadge } from '@/components/ui/TrustBadge/TrustBadge';
import { ProjectSlider } from '@/components/ui/ProjectSlider/ProjectSlider';
import { GoogleReviews } from '@/components/ui/GoogleReviews/GoogleReviews';
import { Metadata } from 'next';
import styles from '@/app/page.module.css';
import pageStyles from './regio.module.css';

// In Next.js 15, params is a Promise.
type Props = {
  params: Promise<{ stad: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stad } = await params;
  const region = regions[stad.toLowerCase()];

  if (!region) return { title: 'Niet Gevonden' };

  return {
    title: `Huis uitbreiden in ${region.name}? | Transparante Prijzen & Lokale Expertise`,
    description: `Een aanbouw of dakopbouw realiseren in regio ${region.name}? Bekijk onze afgeronde projecten en check direct de kosten per m². Creëer uw droomhuis zonder te verhuizen in ${region.name}.`,
    alternates: {
      canonical: `https://huisuitbreiden.nl/regio/${stad.toLowerCase()}`,
    }
  };
}

export function generateStaticParams() {
  return Object.keys(regions).map((stad) => ({ stad }));
}

export default async function RegioPage({ params }: Props) {
  const { stad } = await params;
  const region = regions[stad.toLowerCase()];

  if (!region) {
    notFound();
  }

  return (
    <main>
      <section className={styles.hero} style={{ minHeight: '60vh', paddingBottom: '4rem' }}>
        <div className={`container ${styles.heroContent}`} style={{ paddingTop: '8rem' }}>
          <h1 className="title animate-fade-in" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Uw huis uitbreiden in{' '}
            <span className={pageStyles.highlight}>{region.name}</span>
          </h1>
          <p className="subtitle animate-fade-in delay-100" style={{ maxWidth: '800px', margin: '0 auto 2.5rem' }}>
            {region.heroSubtitle}
          </p>
          <div className={`${styles.heroActions} animate-fade-in delay-200`}>
            <Button href="/berekenen" variant="primary">Bereken prijs voor {region.name}</Button>
            <Button href="/projecten" variant="secondary">Bekijk onze projecten</Button>
          </div>
        </div>
      </section>

      <section className={`section ${pageStyles.localContext}`}>
        <div className="container">
          <div className={pageStyles.contextGrid}>
            <div className={pageStyles.textContent}>
              <h2>Waarom uitbreiden in {region.name}?</h2>
              <p>{region.contextText}</p>
            </div>
            <div className={pageStyles.textContent}>
              <h2>Vergunningen in Gemeente {region.name}</h2>
              <p>{region.permitText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.projectsSection} style={{ background: 'transparent' }}>
        <div className="container">
          <div className={styles.sectionHeader} style={{ marginBottom: '3rem' }}>
            <h2 className="title">{region.projectsLabel}</h2>
          </div>
          <ProjectSlider />
        </div>
      </section>

      <section className={styles.trustSection}>
        <div className={`container ${styles.trustGrid}`}>
          <TrustBadge icon="🏗️" title="500+ Projecten" description="Succesvol opgeleverd" />
          <TrustBadge icon="⭐" title="9.4/10" description="Klantbeoordeling" />
          <TrustBadge icon="⚡" title="Lokaal & Snel" description={`Razendsnel geplaatst in ${region.name}`} />
        </div>
      </section>

      <GoogleReviews />

      <div className={styles.stickyCtaMobile}>
        <Button href="/berekenen" variant="primary" className={styles.fullBtn}>Bereken uw prijs</Button>
      </div>
    </main>
  );
}
