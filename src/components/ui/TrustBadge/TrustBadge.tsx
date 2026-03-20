import React from 'react';
import styles from './TrustBadge.module.css';

interface TrustBadgeProps {
  icon: string | React.ReactNode;
  title: string;
  description?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ icon, title, description }) => {
  return (
    <div className={styles.badge}>
      <div className={styles.iconContainer}>{icon}</div>
      <div className={styles.content}>
        <h4 className={styles.title}>{title}</h4>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
};
