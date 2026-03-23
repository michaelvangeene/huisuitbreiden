import React from 'react';
import styles from './GoogleReviews.module.css';

const reviews = [
  {
    id: 1,
    name: 'Jelle van der Meer',
    text: 'Een goede investering. Wij zijn blij! Duidelijke prijzen en fijne communicatie. Onze dakuitbreiding is precies wat we wilden en de service was top!',
    rating: 5,
    date: '2 maanden geleden',
  },
  {
    id: 2,
    name: 'Sanne de Boer',
    text: 'Vanaf het eerste adviesgesprek tot de uiteindelijke oplevering van onze aanbouw was alles perfect geregeld. Snel en vakkundig geplaatst. Zeker een aanrader!',
    rating: 5,
    date: '4 maanden geleden',
  },
  {
    id: 3,
    name: 'Mark & Lisa',
    text: 'Binnen 5 dagen was onze uitbouw wind- en waterdicht. Ideaal! De vakmannen werkten netjes en dachten goed mee met onze wensen. Zeer tevreden!',
    rating: 5,
    date: '6 maanden geleden',
  },
];

export const GoogleReviews = () => {
  return (
    <section className={styles.reviewsSection}>
      <div className={`container`}>
        <div className={styles.header}>
          <a 
            href="https://www.google.com/search?sca_esv=5327ea79d17249fa&rlz=1C1ONGR_nlNL998NL998&sxsrf=ANbL-n57P6tKzsWPCu1oiZR4KjObRMoG3Q:1774216031318&q=huisuitreiden&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOZGlV0hsiAU95ZagrNRfW7ETF2jOPyLc-9vHm4rjJCN8iC5C2mw8uXRFNDLWF9Jxc2WXyCQ%3D&uds=ALYpb_kKdx-oX15sdjMUmdmJV1RhF2QnqPv1X3uhx5Mm8p1rWzM54Gb1lodh8Qlr0Sj7foMqwweElIUxs_kqJQyStzNRhnSQsNZxIDEuC1ZjizZfVYCFOyk&sa=X&ved=2ahUKEwidtrTivbSTAxW91gIHHUOhMDAQ3PALegQIMxAF&biw=2133&bih=1050&dpr=0.9"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.googleIconWrapper}
            style={{ textDecoration: 'none' }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              <path d="M1 1h22v22H1z" fill="none"/>
            </svg>
            <span className={styles.googleText}>Google Reviews</span>
          </a>
        </div>

        <div className={styles.reviewsGrid}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.reviewCard}>
              <div className={styles.cardHeader}>
                <div className={styles.avatar}>
                  {review.name.charAt(0)}
                </div>
                <div className={styles.reviewerInfo}>
                  <h4 className={styles.reviewerName}>{review.name}</h4>
                  <span className={styles.reviewDate}>{review.date}</span>
                </div>
                <div className={styles.googleBrand}>
                  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>
              <div className={styles.stars}>
                {'★★★★★'.split('').map((star, i) => (
                  <span key={i} className={i < review.rating ? styles.star : styles.starEmpty}>
                    {star}
                  </span>
                ))}
              </div>
              <p className={styles.reviewText}>
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
