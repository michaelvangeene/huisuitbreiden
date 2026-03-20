import { Button } from '@/components/ui/Button/Button';
import { TrustBadge } from '@/components/ui/TrustBadge/TrustBadge';
import { Estimator } from '@/components/forms/Estimator/Estimator';

export default function Pakket1Page() {
  return (
    <main className="animate-fade-in" style={{ paddingBottom: '5rem' }}>
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: '120px' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title" style={{ marginBottom: '1.5rem' }}>Startpakket; concept en vergunning</h1>
          <p className="subtitle" style={{ margin: '0 auto', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
            Ideaal als u zelf een aannemer heeft maar de complexe voorbereiding veilig uit handen wilt geven aan specialisten.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="card" style={{ padding: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Wat doen wij voor u?</h2>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                  Inmeten van de huidige situatie (laserscan)
                </li>
                <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                  Architectonisch Schetsontwerp (inclusief welstandscheck)
                </li>
                <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                  Constructieve berekeningen (dak, balklaag, fundering)
                </li>
                <li style={{ marginBottom: '1rem', paddingLeft: '2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                  Indienen omgevingsvergunning bij uw gemeente
                </li>
                <li style={{ paddingLeft: '2rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                  Communicatie met toezichthouders tot akkoord vergunning
                </li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Benieuwd naar de kosten voor uw specifieke vergunningstraject?</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Meestal is de investering voor een compleet vergunningstraject (architect + constructeur + indienen) rond de €2.500 tot €4.500 afhankelijk van de benodigde extra onderzoeken zoals een sondering. Gebruik de calculator hieronder:
              </p>
              <div style={{ background: 'var(--bg-glass)', border: 'var(--glass-border)', padding: '2rem', borderRadius: '12px' }}>
                <Estimator />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
