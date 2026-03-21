'use client';
import React from 'react';
import styles from './PhotoMarqueeCTA.module.css';
import { Button } from '@/components/ui/Button/Button';

// Omdat Google Drive mappen afgesloten zijn voor automatische downloads, 
// heb ik tijdelijke luxe placeholders gebruikt. Deze vervangt u straks simpelweg 
// door bestanden uit uw Drive-map in de map /public/ te plaatsen!
const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1541882181512-bc0e008fa7a0?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
];

export const PhotoMarqueeCTA = () => {
  return (
    <div className={styles.ctaWrapper}>
      {/* Background Scrolling Track */}
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrack}>
          {/* We dubbelen de array zodat de CSS animatie een naadloze ('infinite') loop kan draaien */}
          {[...PLACEHOLDER_IMAGES, ...PLACEHOLDER_IMAGES, ...PLACEHOLDER_IMAGES].map((src, idx) => (
            <div key={idx} className={styles.marqueeItem}>
              <img src={src} alt={`Huisuitbreiden impressie ${idx}`} />
            </div>
          ))}
        </div>
      </div>
      
      {/* The Central Content Overlay matching the layout of the user's sketch */}
      <div className={styles.ctaOverlay}>
        <div className={styles.ctaContent}>
          <h2 className={styles.title}>Klaar voor meer ruimte in uw woning?</h2>
          <p className={styles.subtitle}>Laat ons in 5 simpele vragen berekenen wat de mogelijkheden en kosten zijn.</p>
          <Button href="/berekenen" variant="primary">Start Prijsindicatie</Button>
        </div>
      </div>
    </div>
  );
};
