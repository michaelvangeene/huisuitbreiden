'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { Button } from '../Button/Button';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} glass`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <svg viewBox="0 0 100 100" width="28" height="28" fill="none" className={styles.icon} xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,10 90,85 10,85" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
            <g stroke="var(--primary)" strokeWidth="8" strokeLinecap="round">
              <line x1="50" y1="35" x2="50" y2="65" />
              <line x1="35" y1="50" x2="65" y2="50" />
            </g>
          </svg>
          Huisuitbreiden
        </Link>
        
        <nav className={styles.desktopNav}>
          <div className={styles.dropdown}>
            <span className={`${styles.link} ${styles.dropdownTrigger}`}>Pakketten <span style={{fontSize: '0.8em'}}>▼</span></span>
            <div className={styles.dropdownContent}>
              <Link href="/pakket-1" className={styles.dropdownItem}>Concept en vergunning</Link>
              <Link href="/pakket-2" className={styles.dropdownItem}>Ontwerp tot uitvoering</Link>
            </div>
          </div>
          <Link href="/projecten" className={styles.link}>Cases</Link>
          <Link href="/werkwijze" className={styles.link}>Werkwijze</Link>
        </nav>
        
        <div className={styles.actions}>
          <div className={`${styles.dropdown} ${styles.showMobileOnly}`}>
            <span className={`${styles.link} ${styles.dropdownTrigger}`}>Pakketten <span style={{fontSize: '0.8em'}}>▼</span></span>
            <div className={`${styles.dropdownContent} ${styles.alignRight}`}>
              <Link href="/pakket-1" className={styles.dropdownItem}>Concept en vergunning</Link>
              <Link href="/pakket-2" className={styles.dropdownItem}>Ontwerp tot uitvoering</Link>
            </div>
          </div>
          <Button href="/berekenen" variant="primary" className={`${styles.navBtn} ${styles.showDesktopOnly}`}>Prijs Berekenen</Button>
        </div>
      </div>
    </header>
  );
};
