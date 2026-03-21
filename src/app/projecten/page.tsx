import { Button } from '@/components/ui/Button/Button';
import { ProjectSlider } from '@/components/ui/ProjectSlider/ProjectSlider';
import { PhotoMarqueeCTA } from '@/components/ui/PhotoMarqueeCTA/PhotoMarqueeCTA';

export default function ProjectenPage() {
  return (
    <div className="container section animate-fade-in" style={{ minHeight: '80vh', paddingTop: '120px' }}>
      <h1 className="title" style={{ textAlign: 'center', marginBottom: '1rem' }}>Onze Gerealiseerde Projecten</h1>
      <p className="subtitle" style={{ textAlign: 'center', marginBottom: '4rem', marginInline: 'auto' }}>
        Ontdek waarom al meer dan 500+ huishoudens in de Randstad kozen voor onze prefab dakopbouwen en aanbouwen.
      </p>

      {/* Re-using the beautiful slider as the primary overview for now */}
      <ProjectSlider />

      <PhotoMarqueeCTA />
    </div>
  );
}
