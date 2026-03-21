'use client';
import React from 'react';
import styles from './PhotoMarqueeCTA.module.css';
import { Button } from '@/components/ui/Button/Button';

const DRIVE_IMAGES = [
  "/marquee/1.png",
  "/marquee/2.png",
  "/marquee/3.png",
  "/marquee/4.png",
  "/marquee/5.png",
  "/marquee/6.png"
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
