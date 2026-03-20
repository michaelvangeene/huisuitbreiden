import { Button } from '@/components/ui/Button/Button';
import { ProjectSlider } from '@/components/ui/ProjectSlider/ProjectSlider';

export default function ProjectenPage() {
  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px' }}>
      <h1 className="title" style={{ textAlign: 'center', marginBottom: '1rem' }}>Onze Gerealiseerde Projecten</h1>
      <p className="subtitle" style={{ textAlign: 'center', marginBottom: '4rem', marginInline: 'auto' }}>
        Ontdek waarom al meer dan 500+ huishoudens in de Randstad kozen voor onze prefab dakopbouwen en aanbouwen.
      </p>

      {/* Re-using the beautiful slider as the primary overview for now */}
      <ProjectSlider />

      <div className="card" style={{ marginTop: '5rem', textAlign: 'center', border: '1px solid var(--accent-color)', background: 'rgba(26,115,232,0.02)' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Klaar voor meer ruimte in uw woning?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>Laat ons in 5 simpele vragen berekenen wat de mogelijkheden en kosten zijn.</p>
        <Button href="/berekenen" variant="primary">Start Prijsindicatie</Button>
      </div>
    </div>
  );
}
