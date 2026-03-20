import { TrustBadge } from '@/components/ui/TrustBadge/TrustBadge';

export default function OverOnsPage() {
  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px', maxWidth: '800px' }}>
      <h1 className="title">Over Huisuitbreiden</h1>
      <p className="subtitle" style={{ marginBottom: '3rem' }}>
        Wij geloven dat een groter huis niet hoeft te betekenen dat u maanden in de rommel zit. 
      </p>

      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1.1rem', marginBottom: '2rem' }}>
        Huisuitbreiden is ontstaan vanuit de frustratie over traditionele bouwprojecten: uitlopende planningen, ondoorzichtige kosten en enorme overlast voor bewoners. Wij draaien dit fundamenteel om met onze 100% prefab methode.
      </p>
      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1.1rem', marginBottom: '4rem' }}>
        Door productie in een geconditioneerde hal en bouw met vaste teams en leveranciers, bieden wij garanties en zekerheid voor huiseigenaren in de hele Randstad (specifiek Amsterdam, Utrecht en Almere). Onze franchiseformule garandeert bovendien dat u altijd werkt met de beste en door ons geïnspecteerde lokale installateurs en aannemers.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        <TrustBadge icon="🏡" title="Onze Missie" description="Betaalbare, snelle en stressvrije uitbreidingen realiseren voor ieder type woning in Nederland." />
        <TrustBadge icon="📈" title="Franchise Netwerk" description="Wij werken enkel met streng geselecteerde en continu getrainde lokale HSB-leveranciers en aannemers." />
      </div>
    </div>
  );
}
