import React from 'react';
import styles from './ProcessSteps.module.css';

export const ProcessSteps = () => {
  return (
    <div className={styles.container}>
      <video autoPlay loop muted playsInline className={styles.bgVideo}>
        <source src="/process-bg.mp4" type="video/mp4" />
      </video>
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.title}>Alle stappen uitgelegd</h2>
          <button className={styles.readMoreBtn}>Lees meer over deze stappen</button>
        </div>

        <div className={styles.stepsWrapper}>
        {/* Rij 1 */}
        <div className={styles.row}>
          <div className={styles.phaseTitle}>Kennismaken & Spelregels</div>
          <div className={styles.pillBox}>
            <div className={styles.pill}>1. Oriënterend gesprek</div>
            <div className={styles.pill}>2. Spelregels in kaart</div>
          </div>
        </div>

        {/* Rij 2 */}
        <div className={styles.row}>
          <div className={styles.phaseTitle}>Ontwerp & Vergunning</div>
          <div className={styles.pillBox}>
            <div className={styles.pill}>3. Ontwerp</div>
            <div className={styles.pill}>4. Gemeentelijke<br/>goedkeuring</div>
            <div className={styles.pill}>5. Definitief<br/>ontwerp</div>
          </div>
        </div>

        {/* Rij 3 */}
        <div className={styles.row}>
          <div className={styles.phaseTitle}>Uitvoering</div>
          <div className={styles.pillBox}>
            <div className={styles.pill}>6. Prefab houtskelet</div>
            <div className={styles.pill}>7. Uitvoering</div>
          </div>
        </div>

        {/* Rij 4 */}
        <div className={styles.row}>
          <div className={styles.phaseTitle}>Oplevering</div>
          <div className={styles.pillBox}>
            <div className={styles.pill} style={{ flex: '1 1 100%' }}>8. Oplevering</div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
