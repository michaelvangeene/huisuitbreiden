import { Button } from '@/components/ui/Button/Button';

export default function WerkwijzePage() {
  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px', maxWidth: '800px' }}>
      <h1 className="title">Onze Werkwijze</h1>
      <p className="subtitle" style={{ marginBottom: '3rem' }}>
        Van het eerste idee tot de oplevering, wij maken het proces simpel, voorspelbaar en inzichtelijk.
      </p>

      <div style={{ paddingLeft: '2rem', borderLeft: '4px solid var(--accent-color)', marginTop: '2rem' }}>
        <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '-3.2rem', background: 'var(--accent-color)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>De berekening & het gesprek</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', fontSize: '1.05rem' }}>U vult onze online estimator in. Daarna bellen we kort om de wensen af te stemmen en ontvangt u een gerichte offerte-indicatie. Volledig vrijblijvend.</p>
        </div>

        <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '-3.2rem', background: 'var(--accent-color)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Ontwerp & Check</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', fontSize: '1.05rem' }}>We komen langs om de woning exact in te meten. Onze constructeur en architect maken de bouwtekeningen klaar. Bij akkoord dienen we deze in bij de gemeente (Startpakket; concept en vergunning).</p>
        </div>

        <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '-3.2rem', background: 'var(--accent-color)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>3</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Prefab Productie</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', fontSize: '1.05rem' }}>Zodra de vergunning rond is, start het proces in de fabriek. De houtskeletbouw elementen, kozijnen en isolatie worden droog en op de millimeter nauwkeurig in elkaar gezet.</p>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '-3.2rem', background: 'var(--accent-color)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>4</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Plaatsing & Afbouw (1-3 dagen)</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5', fontSize: '1.05rem' }}>Op afgesproken datum openen we uw dak of gevel, hijsen de prefab elementen op hun plek met de kraan en maken de woning diezelfde dag nog wind- en waterdicht.</p>
        </div>
      </div>

      <div style={{ marginTop: '5rem' }}>
        <Button href="/berekenen" variant="primary">Start nu met stap 1</Button>
      </div>
    </div>
  );
}
