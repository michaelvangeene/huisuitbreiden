import { Button } from '@/components/ui/Button/Button';
import { ProcessSteps } from '@/components/ui/ProcessSteps/ProcessSteps';

export default function WerkwijzePage() {
  return (
    <main style={{ paddingTop: '120px', paddingBottom: '6rem' }}>
      <div className="container animate-fade-in">
        <h1 className="title" style={{ textAlign: 'center' }}>Onze Werkwijze</h1>
        <p className="subtitle" style={{ textAlign: 'center', margin: '0 auto 4rem auto' }}>
          Van het eerste idee tot de sleutelklare oplevering. Wij maken het hele proces voor u simpel, voorspelbaar en inzichtelijk.
        </p>

        <ProcessSteps />

        <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center' }}>
          <Button href="/berekenen" variant="primary">Start uw verbouwing</Button>
        </div>
      </div>
    </main>
  );
}
