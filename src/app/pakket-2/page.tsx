import { Button } from '@/components/ui/Button/Button';
import { TrustBadge } from '@/components/ui/TrustBadge/TrustBadge';
import { Estimator } from '@/components/forms/Estimator/Estimator';

export default function Pakket2Page() {
  return (
    <main className="animate-fade-in" style={{ paddingBottom: '5rem' }}>
      <section className="section" style={{ background: 'var(--accent-color)', paddingTop: '120px', color: 'white' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title" style={{ marginBottom: '1.5rem', color: 'white' }}>Totaalpakket, ontwerp en uitvoering</h1>
          <p className="subtitle" style={{ margin: '0 auto', fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)' }}>
            Het complete pakket. Wij ontwerpen, regelen de vergunningen, pre-fabriceren in de werkplaats en plaatsen uw opbouw binnen enkele dagen.
          </p>
        </div>
      </section>

      <section className="section" style={{ padding: '2rem 0', background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', textAlign: 'center' }}>
            <TrustBadge icon="⚡" title="Binnen 5 Dagen Dicht" description="Geen wekenlange overlast" />
            <TrustBadge icon="🛡️" title="10 Jaar Garantie" description="Constructie en isolatie gegarandeerd" />
            <TrustBadge icon="🏅" title="100% Ontzorging" description="Eén enkel aanspreekpunt" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
            
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Van casco tot sleutelklaar</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Elke aanbouw of dakopbouw die wij maken is uniek, maar ons proces niet. Dat is strak en efficiënt. Alle houten structuur-elementen (HSB) bouwen we in de loods. Zodra het geraamte klaar is, komen we met de kraan en hijsen we de modules in een dag of 2 dicht.
              </p>

              <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Inbegrepen in Totaalpakket:</h3>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                    <strong>Alles van Startpakket:</strong> Ontwerp, berekeningen & vergunningen
                  </li>
                  <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                    <strong>Productie:</strong> Houtskelet bouw (HSB)
                  </li>
                  <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                    <strong>Kraankosten & Logistiek:</strong> Zwaar materieel voor veilige plaatsing
                  </li>
                  <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                    <strong>Casco of Sleutelklaar:</strong> Naar wens isolatie, stucwerk en afschilderen
                  </li>
                </ul>
              </div>
            </div>

            <div style={{ padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '12px', background: 'var(--bg-primary)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Hoeveel kost uw project?</h3>
                <Estimator />
            </div>
            
          </div>
        </div>
      </section>
    </main>
  );
}
