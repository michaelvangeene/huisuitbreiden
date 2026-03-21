'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './ProjectSlider.module.css';

const REAL_PROJECTS = [
  { id: 1, title: '3e Oosterparkstraat 198', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 2, title: 'Agricolastraat 152', location: 'Wijk bij Duurstede', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 3, title: 'Amstelstraat 35', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: true },
  { id: 4, title: 'Bachlaan 45', location: 'Veenendaal', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 5, title: 'Bert Haanstrakade 428', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: true },
  { id: 6, title: 'Blauwpijpstraat 33', location: 'Amsterdam', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 7, title: 'Brouwersgracht 847', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 8, title: 'Brouwersgracht 905', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 9, title: 'Cuneralaan 34', location: 'Rhenen', year: '2022', guidanceIncluded: true, contractorInvolved: true },
  { id: 10, title: 'Debussystraat 39', location: 'Amersfoort', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 11, title: 'Delfgaauwstraat 51 A/B/C', location: 'Amsterdam', year: '2024', guidanceIncluded: false, contractorInvolved: false },
  { id: 12, title: 'Derde Oosterparkstraat 198D', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 13, title: 'Doornenburg 5', location: 'Veenendaal', year: '2022', guidanceIncluded: true, contractorInvolved: true },
  { id: 14, title: 'Edward Masseystraat 12', location: 'Amsterdam', year: '2024', guidanceIncluded: true, contractorInvolved: false },
  { id: 15, title: 'Egelkopstraat 1', location: 'Amsterdam', year: '2026', guidanceIncluded: true, contractorInvolved: false },
  { id: 16, title: 'Faunalaan', location: 'Driebergen-Rijsenburg', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 17, title: 'Faunalaan 41', location: 'Driebergen-Rijsenburg', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 18, title: 'Fritz Dietrich Kahlenbergstraat 11b', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 19, title: 'Gerard-Doustraat 24 hs', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 20, title: 'GJ Wiefferingdreef 9', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: false },
  { id: 21, title: 'Govert Flinckstraat 168E', location: 'Amsterdam', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 22, title: 'Grote Lijster 16', location: 'Muiden', year: '2025', guidanceIncluded: true, contractorInvolved: true },
  { id: 23, title: 'Hobbematraat 27', location: 'Amersfoort', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 24, title: 'Hogeweg 28-3', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 25, title: 'Hogeweg 38', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: false },
  { id: 26, title: 'Hudigstraat 74', location: 'Rotterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 27, title: 'J.J. Allanstraat 172a', location: 'Westzaan', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 28, title: 'J.J.M. Vegterstraat 6', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 29, title: 'J.J.M. Vegterstraat 6 + 8', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 30, title: 'Kanaalstraat 106', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 31, title: 'Koopvaardersplantsoen 87', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 32, title: 'Lijnbaan 63', location: 'Rotterdam', year: '2025', guidanceIncluded: true, contractorInvolved: true },
  { id: 33, title: 'Lisdoddelaan 94b', location: 'Amsterdam', year: '2024', guidanceIncluded: true, contractorInvolved: false },
  { id: 34, title: 'Mechelenstraat 10', location: 'Waalwijk', year: '2026', guidanceIncluded: true, contractorInvolved: true },
  { id: 35, title: 'Meentweg 43A', location: 'Blaricum', year: '2026', guidanceIncluded: true, contractorInvolved: true },
  { id: 36, title: 'Nuovaweg 2', location: 'Alphen aan den Rijn', year: '2023', guidanceIncluded: true, contractorInvolved: true },
  { id: 37, title: 'Paradijsweg 104', location: 'Ter Aar', year: '2024', guidanceIncluded: true, contractorInvolved: true },
  { id: 38, title: 'Pleinesbos 65', location: 'Vleuten', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 39, title: 'Pythagorasstraat 83-1', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 40, title: 'Rijksstraatweg 2', location: 'Duivendrecht', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 41, title: 'Rijksstraatweg 219', location: 'Duivendrecht', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 42, title: 'Rochussenstraat 305-03', location: 'Rotterdam', year: '2025', guidanceIncluded: true, contractorInvolved: false },
  { id: 43, title: 'Ruyschstraat 343a', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 44, title: 'Smedemanplein 15', location: 'Amstelveen', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 45, title: 'Swadenburgerdam 18 - 26', location: 'Swadenburgerdam', year: '2024', guidanceIncluded: true, contractorInvolved: false },
  { id: 46, title: 'Tilanusstraat 45-IV', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 47, title: 'van der Leelaan 18', location: 'Doorn', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 48, title: 'Vrolikstraat 277-4', location: 'Amsterdam', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 49, title: 'Westerdokdijk 567', location: 'Amsterdam', year: '2026', guidanceIncluded: true, contractorInvolved: true },
  { id: 50, title: 'Willem Walravenhove 66', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 51, title: 'Zacharias Jansestraat 32-3', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
  { id: 52, title: 'Zandpad 133', location: 'Breukelen', year: '2025', guidanceIncluded: true, contractorInvolved: true },
  { id: 53, title: 'Zwanebloemlaan 212', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: false },
  { id: 54, title: 'Zwanenbloemlaan 202', location: 'Amsterdam', year: '2025', guidanceIncluded: true, contractorInvolved: false },
  { id: 55, title: 'Zwanenbloemlaan 204', location: 'Amsterdam', year: '2026', guidanceIncluded: true, contractorInvolved: false },
  { id: 56, title: 'Zwanenbloemlaan 208', location: 'Amsterdam', year: '2022', guidanceIncluded: true, contractorInvolved: false },
  { id: 57, title: 'Zwanenbloemlaan 232', location: 'Amsterdam', year: '2023', guidanceIncluded: true, contractorInvolved: false },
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
