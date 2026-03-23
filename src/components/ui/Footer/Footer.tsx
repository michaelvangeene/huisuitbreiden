import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.column}>
          <h3 className={styles.brand}>
            <svg viewBox="0 0 100 100" width="28" height="28" fill="none" className={styles.icon} xmlns="http://www.w3.org/2000/svg">
              <polygon points="50,10 90,85 10,85" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
              <g stroke="var(--primary)" strokeWidth="8" strokeLinecap="round">
                <line x1="50" y1="35" x2="50" y2="65" />
                <line x1="35" y1="50" x2="65" y2="50" />
              </g>
            </svg>
            Huisuitbreiden
          </h3>
          <p className={styles.text}>
            Dé specialist in prefab dakopbouwen en aanbouwen in Amsterdam, Utrecht en Almere. 
            Meer ruimte zonder lange verbouwing.
          </p>
        </div>
        
        <div className={styles.column}>
          <h4 className={styles.title}>Diensten</h4>
          <Link href="/pakket-1" className={styles.link}>Startpakket; concept en vergunning</Link>
          <Link href="/pakket-2" className={styles.link}>Totaalpakket, ontwerp en uitvoering</Link>
          <Link href="/projecten" className={styles.link}>Onze Cases</Link>
        </div>
        
        <div className={styles.column}>
          <h4 className={styles.title}>Informatie</h4>
          <Link href="/over-ons" className={styles.link}>Over ons</Link>
          <Link href="/werkwijze" className={styles.link}>Werkwijze</Link>
          <Link href="/faq" className={styles.link}>Veelgestelde vragen</Link>
          
          <h4 className={styles.title} style={{ marginTop: '1.5rem' }}>Werkgebied</h4>
          <Link href="/regio/amsterdam" className={styles.link}>Aanbouw Amsterdam</Link>
          <Link href="/regio/amstelveen" className={styles.link}>Aanbouw Amstelveen</Link>
          <Link href="/regio/utrecht" className={styles.link}>Aanbouw Utrecht</Link>
        </div>
        
        <div className={styles.column}>
          <h4 className={styles.title}>Contact</h4>
          <p className={styles.text}>📞 085 123 4567</p>
          <p className={styles.text}>✉️ info@huisuitbreiden.nl</p>
        </div>
      </div>
      
      <div className={`container ${styles.bottom}`}>
        <p className={styles.copyright}>© {new Date().getFullYear()} Huisuitbreiden. Alle rechten voorbehouden.</p>
        <div className={styles.legalLinks}>
          <Link href="/privacy" className={styles.legalLink}>Privacy</Link>
          <Link href="/cookies" className={styles.legalLink}>Cookies</Link>
          <Link href="/voorwaarden" className={styles.legalLink}>Voorwaarden</Link>
        </div>
      </div>
    </footer>
  );
};
