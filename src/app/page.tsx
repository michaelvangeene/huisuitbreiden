import { Button } from '@/components/ui/Button/Button';
import { Estimator } from '@/components/forms/Estimator/Estimator';
import { TrustBadge } from '@/components/ui/TrustBadge/TrustBadge';
import { ProjectSlider } from '@/components/ui/ProjectSlider/ProjectSlider';
import { HeroVideo } from '@/components/ui/HeroVideo/HeroVideo';
import styles from './page.module.css';

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <HeroVideo />
        <div className={`container ${styles.heroContent}`}>
          <h1 className="title animate-fade-in">Zorgeloos een groter thuis</h1>
          <p className="subtitle animate-fade-in delay-100">
            Specialist in dakopbouwen en aanbouwen door heel Nederland. Van schets tot oplevering, wij regelen alles.
          </p>
          <div className={`${styles.heroActions} animate-fade-in delay-200`}>
            <Button href="/berekenen" variant="primary" className={styles.hideOnMobile}>Bereken uw Prijs</Button>
            <Button href="/projecten" variant="secondary">Bekijk onze Cases</Button>
            <a href="https://wa.me/31626130070" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn} aria-label="WhatsApp Ons">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className={styles.trustSection}>
        <div className={`container ${styles.trustGrid}`}>
          <TrustBadge icon="🏗️" title="500+ Projecten" description="Succesvol opgeleverd" />
          <TrustBadge icon="⭐" title="9.4/10" description="Klantbeoordeling" />
          <TrustBadge icon="⚡" title="Prefab Bouw" description="Binnen 5 dagen wind- en waterdicht" />
          <TrustBadge icon="🛡️" title="10 Jaar Garantie" description="Op constructie en dakbedekking" />
        </div>
      </section>

      <section className={`section ${styles.projectsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="title">Recente Projecten</h2>
            <p className="subtitle">Bekijk wat we voor andere huiseigenaren in de Randstad hebben gerealiseerd.</p>
          </div>
          <ProjectSlider />
          <div className={styles.centerAction}>
            <Button href="/projecten" variant="outline">Bekijk alle projecten</Button>
          </div>
        </div>
      </section>

      <section id="pakketten" className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="title">Kies uw Pakket</h2>
            <p className="subtitle">Wij bieden twee overzichtelijke pakketten aan, afhankelijk van hoeveel u zelf wilt regelen.</p>
          </div>
          <div className={styles.servicesGrid}>
            <div className={`card ${styles.serviceCard}`}>
              <div className={styles.serviceIcon}>📐</div>
              <h3 className={styles.serviceTitle}>
                Startpakket<br/>
                concept en vergunning
              </h3>
              <p className={styles.serviceDesc}>Ideaal als u zelf een aannemer heeft maar de complexe voorbereiding wilt uitbesteden.</p>
              <ul className={styles.serviceList}>
                <li>Architectonisch en constructief ontwerp</li>
                <li>Vergunningsaanvraag bij de gemeente</li>
                <li>Welstandscontrole</li>
              </ul>
              <Button href="/pakket-1" variant="outline" className={styles.serviceBtn}>Meer Informatie</Button>
            </div>
            <div className={`card ${styles.serviceCard} ${styles.serviceCardPrimary}`}>
              <div className={styles.popularBadge}>Meest Gekozen</div>
              <div className={styles.serviceIcon}>🔨</div>
              <h3 className={styles.serviceTitle}>
                Totaalpakket<br/>
                ontwerp en uitvoering
              </h3>
              <p className={styles.serviceDesc}>Het complete pakket van A tot Z. Wij bouwen de uitbreiding en leveren casco of sleutelklaar op.</p>
              <ul className={styles.serviceList}>
                <li>Alles uit Startpakket</li>
                <li>Fabricage en plaatsing (prefab)</li>
                <li>Volledige afbouw (optioneel)</li>
              </ul>
              <Button href="/pakket-2" variant="primary" className={styles.serviceBtn}>Meer Informatie</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.benefitsSection}`}>
        <div className={`container ${styles.benefitsLayout}`}>
          <div className={styles.benefitItems}>
            <h2 className="title">Waarom kiezen voor Huisuitbreiden?</h2>
            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>⏱️</div>
              <div>
                <h4>Snelle Plaatsing</h4>
                <p>Afhankelijk van de locatie kunnen we binnen 3 tot 10 werkdagen opleveren</p>
              </div>
            </div>
            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>💶</div>
              <div>
                <h4>Transparante Prijzen</h4>
                <p>U weet vooraf precies waar u aan toe bent. Gebruik onze estimator voor een directe indicatie.</p>
              </div>
            </div>
            <div className={styles.benefitItem}>
              <div className={styles.benefitIcon}>👷</div>
              <div>
                <h4>Eén Aanspreekpunt</h4>
                <p>Van de eerste schets tot de laatste lik verf: u heeft één vaste architect of projectleider.</p>
              </div>
            </div>
          </div>
          <div className={styles.benefitsVisual}>
            <div className={styles.glassVisual}>
              <div className={styles.floatingTag}>+30m² Woonruimte</div>
              
            </div>
          </div>
        </div>
      </section>



      <section className={`section ${styles.processSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="title">Onze Werkwijze in 3 Stappen</h2>
          </div>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>Advies & Ontwerp</h3>
              <p>We bespreken uw wensen, maken een schets en regelen (indien nodig) de vergunning.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Voorbereiding (Prefab)</h3>
              <p>In onze werkplaats wordt uw uitbreiding op de millimeter nauwkeurig voorbereid.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Plaatsing & Afbouw</h3>
              <p>Binnen een week wordt de uitbreiding geplaatst. Daarna volgt de verdere afbouw naar wens.</p>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.stickyCtaMobile}>
        <Button href="/berekenen" variant="primary" className={styles.fullBtn}>Prijs Berekenen</Button>
      </div>
    </main>
  );
}
