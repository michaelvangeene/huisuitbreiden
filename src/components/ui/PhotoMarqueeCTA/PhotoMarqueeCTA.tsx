'use client';
import React from 'react';
import styles from './PhotoMarqueeCTA.module.css';
import { Button } from '@/components/ui/Button/Button';

const DRIVE_IMAGES = [
  "https://drive.google.com/thumbnail?id=1QZcxPLErDeZLkjEKPm-WXKQyd3RMTRpT&sz=w800",
  "https://drive.google.com/thumbnail?id=1LsBQ5Cpl1mtgkgg9NuLoo1wzNafXtK9j&sz=w800",
  "https://drive.google.com/thumbnail?id=1DcWAsRrpO0khlDki8yv1kd5QUFmYkI51&sz=w800",
  "https://drive.google.com/thumbnail?id=14zdODKCRLbeeGHPDZCc_uXP7-EXzK86c&sz=w800",
  "https://drive.google.com/thumbnail?id=19b5sv9pT0GGdhC0C45rszG11l2547vYS&sz=w800",
  "https://drive.google.com/thumbnail?id=1xWY8zhkp2i__PHvIvdhrS2eH2vlK2aFZ&sz=w800"
];

export const PhotoMarqueeCTA = () => {
  return (
    <div className={styles.sectionContainer}>
      {/* Standalone Scrolling Gallery */}
      <div className={styles.galleryWrapper}>
        <div className={styles.marqueeTrack}>
          {/* We dubbelen de array zodat de CSS animatie een naadloze ('infinite') loop kan draaien */}
          {[...DRIVE_IMAGES, ...DRIVE_IMAGES, ...DRIVE_IMAGES].map((src, idx) => (
            <div key={idx} className={styles.marqueeItem}>
              <img src={src} alt={`Huisuitbreiden impressie ${idx}`} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Standalone CTA Box Below */}
      <div className={styles.ctaBox}>
        <h2 className={styles.title}>Klaar voor meer ruimte in uw woning?</h2>
        <p className={styles.subtitle}>Laat ons in 5 simpele vragen berekenen wat de mogelijkheden en kosten zijn.</p>
        <Button href="/berekenen" variant="primary">Start Prijsindicatie</Button>
      </div>
    </div>
  );
};
