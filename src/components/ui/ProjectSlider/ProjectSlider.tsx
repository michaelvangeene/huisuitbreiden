'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './ProjectSlider.module.css';

const REAL_PROJECTS = [
  { id: 1, title: '3e Oosterparkstraat 198', location: 'Amsterdam', year: '2023', type: 'Dakopbouw', extract: 'HSB-uitwerking voor een dakopbouwproject.', guidanceIncluded: true, contractorInvolved: true },
  { id: 2, title: 'Agricolastraat 152', location: 'Wijk bij Duurstede', year: '2022', type: 'Schetsontwerp', extract: 'Schetsontwerp met varianten voor een verbouwing.', guidanceIncluded: true, contractorInvolved: false },
  { id: 3, title: 'Amstelstraat 35', location: 'Amsterdam', year: '2025', type: 'Horeca interieur', extract: 'Ontwerp- en uitwerkingstraject voor een horecaconcept.', guidanceIncluded: true, contractorInvolved: true },
  { id: 4, title: 'Bachlaan 45', location: 'Veenendaal', year: '2022', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: false },
  { id: 5, title: 'Bert Haanstrakade 428', location: 'Amsterdam', year: '2025', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: true },
  { id: 6, title: 'Blauwpijpstraat 33', location: 'Amsterdam', year: '2022', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: false },
  { id: 7, title: 'Brouwersgracht 847', location: 'Amsterdam', year: '2023', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: true },
  { id: 8, title: 'Cuneralaan 34', location: 'Rhenen', year: '2022', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: true },
  { id: 9, title: 'Debussystraat 39', location: 'Amersfoort', year: '2022', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: false },
  { id: 10, title: 'Doornenburg 5', location: 'Veenendaal', year: '2022', type: 'Omgevingsvergunning', extract: 'Ontwerp en uitwerking voor een vergunningstraject.', guidanceIncluded: true, contractorInvolved: true },
];

export const ProjectSlider = () => {
  const [projects, setProjects] = useState(REAL_PROJECTS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Schud de projecten willekeurig door elkaar op de client (voorkomt hydration errors)
    const shuffled = [...REAL_PROJECTS].sort(() => 0.5 - Math.random());
    setProjects(shuffled);

    // Laat de slider automatisch elke 5 seconden veranderen
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REAL_PROJECTS.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  const currentProject = projects[currentIndex];

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.sliderVisual}>
        <iframe 
          className={styles.mapIframe} 
          src={`https://maps.google.com/maps?q=${encodeURIComponent(currentProject.title + ', ' + currentProject.location)}&t=m&z=13&ie=UTF8&iwloc=&output=embed`} 
          title={`Locatiekaart ${currentProject.title}`}
          loading="lazy"
        />
        <div className={styles.imagePlaceholder}>
          <div className={styles.glassOverlay}>
             <span className={styles.typeTag}>{currentProject.year} Opgeleverd</span>
          </div>
        </div>
        
        <div className={styles.controls}>
          <button onClick={prev} className={styles.controlBtn} aria-label="Vorige">
            <svg viewBox="0 0 100 100" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="75,15 75,85 15,50" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
            </svg>
          </button>
          <button onClick={next} className={styles.controlBtn} aria-label="Volgende">
            <svg viewBox="0 0 100 100" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="25,15 25,85 85,50" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className={styles.sliderInfo}>
        <div className={styles.stats}>
          <span className={styles.statItem}>📍 {currentProject.location}</span>
          
          {currentProject.guidanceIncluded && currentProject.contractorInvolved ? (
             <Link href="/pakket-2" className={styles.statItem} style={{ textDecoration: 'none' }}><span style={{marginRight: '0.4rem'}}>△</span> Totaalpakket</Link>
          ) : currentProject.guidanceIncluded ? (
             <Link href="/pakket-1" className={styles.statItem} style={{ textDecoration: 'none' }}><span style={{marginRight: '0.4rem'}}>📐</span> Startpakket</Link>
          ) : currentProject.contractorInvolved ? (
             <Link href="/pakket-2" className={styles.statItem} style={{ textDecoration: 'none' }}><span style={{marginRight: '0.4rem'}}>△</span> Totaalpakket</Link>
          ) : null}
        </div>
        <h3 className={styles.projectTitle}>{currentProject.title}</h3>
      </div>
    </div>
  );
};
