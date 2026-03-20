import { Button } from '@/components/ui/Button/Button';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const services = ['dakopbouw', 'aanbouw'];
  const cities = ['amsterdam', 'utrecht', 'almere'];
  
  const params = [];
  for (const service of services) {
    for (const city of cities) {
      params.push({ service, city });
    }
  }
  return params;
}

export default function SeoLandingPage({ params }: { params: { service: string, city: string } }) {
  const { service, city } = params;
  
  if (!['dakopbouw', 'aanbouw'].includes(service) || !['amsterdam', 'utrecht', 'almere'].includes(city)) {
    notFound();
  }

  const TitleService = service.charAt(0).toUpperCase() + service.slice(1);
  const TitleCity = city.charAt(0).toUpperCase() + city.slice(1);

  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title" style={{ fontSize: '3rem' }}>Uw specialist voor een {TitleService} in {TitleCity}</h1>
        <p className="subtitle" style={{ marginBottom: '3rem', fontSize: '1.2rem' }}>
          Bent u op zoek naar meer ruimte in {TitleCity}? Met een prefab {service} voegen we razendsnel vierkante meters toe aan uw woning, 
          zonder de overlast van een maandenlange traditionele verbouwing.
        </p>

        <div className="card" style={{ marginBottom: '3rem', border: 'none', background: 'var(--bg-secondary)' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Waarom een {service} in {TitleCity}?</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1.05rem' }}>
            Veel huiseigenaren in {TitleCity} kiezen voor onze prefab methode omdat verhuizen vaak duurder en tijdrovender is. 
            Met meer dan 500 gerealiseerde projecten in de Randstad, kennen wij de specifieke eisen en vergunningsregels van de gemeente {TitleCity} exact. 
            Wij regelen alles: van het ontwerp (Startpakket; concept en vergunning) tot de complete uitvoering (Totaalpakket, ontwerp en uitvoering).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Button href="/berekenen" variant="primary">Bereken uw prijsindicatie</Button>
          <Button href="/projecten" variant="secondary">Bekijk projecten in {TitleCity}</Button>
        </div>
      </div>
    </div>
  );
}
