import { Button } from '@/components/ui/Button/Button';

export default function FAQPage() {
  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px', maxWidth: '800px' }}>
      <h1 className="title">Veelgestelde Vragen</h1>
      <p className="subtitle" style={{ marginBottom: '3rem' }}>
        Alles wat u moet weten over het plaatsen van een prefab dakopbouw of aanbouw.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '4rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Heb ik een vergunning nodig?</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Voor een dakopbouw vrijwel altijd. Voor een aanbouw (aan de achterzijde) bent u vaak vergunningsvrij tot 4 meter diep. Wij verzorgen de complete vergunningscheck en aanvraag in het Startpakket.</p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Hoe lang duurt de bouw?</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Dankzij onze prefab methode staat de cascobouw vaak al binnen 1 of 2 dagen op uw woning, wind- en waterdicht. De verdere afbouw (stucen, elektra, loodgieterswerk) duurt gemiddeld 1 tot 3 weken, afhankelijk van uw pakketkeuze.</p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Wat kost het ongeveer?</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Omdat elke woning anders is, rekenen we met een basistarief plus een m2 prijs. Gebruik onze online calculator voor een zeer nauwkeurige eerste indicatie.</p>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center', background: 'var(--bg-secondary)', border: 'none' }}>
        <h3 style={{ marginBottom: '1rem' }}>Staat uw vraag er niet tussen?</h3>
        <Button href="/berekenen" variant="primary">Start uw gratis adviesgesprek</Button>
      </div>
    </div>
  );
}
