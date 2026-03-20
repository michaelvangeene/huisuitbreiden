'use client';

import React, { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import styles from './Estimator.module.css';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type ProjectType = 'Dakopbouw' | 'Aanbouw' | null;
type FinishLevel = 'Casco' | 'Sleutelklaar' | null;

export const Estimator = () => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<ProjectType>(null);
  const [m2, setM2] = useState<number>(30);
  const [finish, setFinish] = useState<FinishLevel>(null);
  const [city, setCity] = useState('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ROI Calculator states
  const [postcode, setPostcode] = useState('');
  const [m2Price, setM2Price] = useState<number | null>(null);
  const [calculatedRoi, setCalculatedRoi] = useState(false);

  // Simple calculation logic
  const calculatePriceRange = () => {
    if (!projectType || !finish) return { min: 0, max: 0 };
    
    let baseMin = 0;
    let baseMax = 0;

    if (projectType === 'Dakopbouw') {
      baseMin = 45000 + (m2 * 1000);
      baseMax = 55000 + (m2 * 1400);
    } else {
      baseMin = 25000 + (m2 * 1200);
      baseMax = 35000 + (m2 * 1600);
    }

    if (finish === 'Casco') {
      baseMin *= 0.75;
      baseMax *= 0.75;
    }

    return { min: Math.round(baseMin), max: Math.round(baseMax) };
  };

  const calculateRoi = () => {
    const code = parseInt(postcode.replace(/\D/g, '').substring(0, 4));
    if (isNaN(code)) return;

    let avgPrice = 4000; // Landelijk gemiddelde fallback

    // --- Noord-Holland ---
    if (code >= 1000 && code <= 1099) avgPrice = 7500; // Amsterdam
    else if (code >= 1100 && code <= 1119) avgPrice = 5800; // A'dam Zuidoost/Diemen
    else if (code >= 1180 && code <= 1189) avgPrice = 6200; // Amstelveen
    else if (code >= 1200 && code <= 1223) avgPrice = 6500; // Hilversum / Gooi
    else if (code >= 1400 && code <= 1463) avgPrice = 5600; // Bussum / Purmerend
    else if (code >= 1500 && code <= 1567) avgPrice = 4800; // Zaandam
    else if (code >= 2000 && code <= 2037) avgPrice = 6500; // Haarlem
    else if (code >= 2130 && code <= 2158) avgPrice = 5500; // Hoofddorp
    
    // --- Zuid-Holland ---
    else if (code >= 2200 && code <= 2231) avgPrice = 6000; // Noordwijk
    else if (code >= 2300 && code <= 2334) avgPrice = 5500; // Leiden
    else if (code >= 2500 && code <= 2599) avgPrice = 4800; // Den Haag
    else if (code >= 2600 && code <= 2632) avgPrice = 5200; // Delft
    else if (code >= 3000 && code <= 3199) avgPrice = 4200; // Rotterdam / Schiedam
    else if (code >= 3300 && code <= 3335) avgPrice = 3800; // Dordrecht

    // --- Utrecht ---
    else if (code >= 3500 && code <= 3585) avgPrice = 5800; // Utrecht
    else if (code >= 3400 && code <= 3439) avgPrice = 4500; // IJsselstein/Nieuwegein
    else if (code >= 3700 && code <= 3769) avgPrice = 5300; // Zeist / Soest
    else if (code >= 3800 && code <= 3836) avgPrice = 5000; // Amersfoort

    // --- Flevoland ---
    else if (code >= 1300 && code <= 1399) avgPrice = 4300; // Almere
    else if (code >= 8200 && code <= 8249) avgPrice = 3600; // Lelystad

    // --- Noord-Brabant ---
    else if (code >= 4800 && code <= 4827) avgPrice = 4000; // Breda
    else if (code >= 5000 && code <= 5049) avgPrice = 3800; // Tilburg
    else if (code >= 5200 && code <= 5249) avgPrice = 4200; // Den Bosch
    else if (code >= 5600 && code <= 5667) avgPrice = 4300; // Eindhoven

    // --- Gelderland & Overijssel ---
    else if (code >= 6500 && code <= 6546) avgPrice = 4200; // Nijmegen
    else if (code >= 6800 && code <= 6846) avgPrice = 4100; // Arnhem
    else if (code >= 7300 && code <= 7339) avgPrice = 3900; // Apeldoorn
    else if (code >= 8000 && code <= 8049) avgPrice = 4000; // Zwolle
    
    // --- Noord & Oost ---
    else if (code >= 9700 && code <= 9747) avgPrice = 4100; // Groningen
    else if (code >= 8900 && code <= 8939) avgPrice = 3200; // Leeuwarden
    else if (code >= 7500 && code <= 7548) avgPrice = 3400; // Enschede

    else if (code >= 4000 && code < 4800) avgPrice = 3700; // Zeeland / W. Brabant
    else if (code >= 5700 && code < 6500) avgPrice = 3600; // Limburg

    // Tel overal 10% bij op voor een realistischer huidig beeld (op verzoek)
    avgPrice = Math.round(avgPrice * 1.10);

    setM2Price(avgPrice);
    setCalculatedRoi(true);
  };

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const price = calculatePriceRange();
      
      const payload = {
        Naam: name,
        Email: email,
        Type: projectType,
        Oppervlakte: `${m2} m2`,
        Afwerking: finish,
        Locatie: city,
        Prijsindicatie: `€${price.min} - €${price.max}`,
        _subject: `Nieuwe Aanvraag: ${projectType} uit ${city} van ${name}`,
        _template: 'table',
        _captcha: 'false'
      };

      // Stuur direct een e-mail naar studiovangeene@gmail.com
      await fetch('https://formsubmit.co/ajax/studiovangeene@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      
      // Optionele Firebase backup (indien ingesteld)
      if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
        await addDoc(collection(db, 'leads'), {
          projectType,
          m2,
          finish,
          city,
          name,
          email,
          estimatedMin: price.min,
          estimatedMax: price.max,
          submittedAt: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error("Fout bij verzenden: ", error);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <>
      {submitted && (
        <div className={styles.modalOverlay}>
          <div className={`card ${styles.successModal}`}>
             <div className={styles.successIcon}>🎉</div>
             <h2 className={styles.title}>Aanvraag Ontvangen!</h2>
             <p className={styles.subtitle}>Bedankt {name}. We hebben een bevestiging gestuurd naar {email}. We nemen binnen 1 werkdag contact op om het project {city === 'Anders' ? 'met u' : `in ${city}`} te bespreken.</p>
             <Button onClick={() => setSubmitted(false)} variant="outline">Sluiten</Button>
          </div>
        </div>
      )}

      <div className={`card ${styles.estimatorContainer}`}>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${(step / 5) * 100}%` }}></div>
      </div>
      
      <div className={styles.stepHeader}>
        <span className={styles.stepIndicator}>Stap {step} van 5</span>
        <h2 className={styles.title}>
          {step === 1 && 'Wat voor uitbreiding wenst u?'}
          {step === 2 && 'Hoe groot moet de uitbreiding worden?'}
          {step === 3 && 'Welk afwerkingsniveau kiest u?'}
          {step === 4 && 'Waar is het project?'}
          {step === 5 && 'Uw Prijsindicatie & Gegevens'}
        </h2>
      </div>

      <div className={styles.stepContent}>
        {step === 1 && (
          <div className={styles.optionsGrid}>
            <button 
              className={`${styles.optionCard} ${projectType === 'Dakopbouw' ? styles.selected : ''}`}
              onClick={() => { setProjectType('Dakopbouw'); setTimeout(() => setStep(2), 250); }}
            >
              <span className={styles.optionIcon}>🏠</span>
              <span className={styles.optionLabel}>Dakopbouw</span>
              <span className={styles.optionDesc}>Extra verdieping op uw woning</span>
            </button>
            <button 
              className={`${styles.optionCard} ${projectType === 'Aanbouw' ? styles.selected : ''}`}
              onClick={() => { setProjectType('Aanbouw'); setTimeout(() => setStep(2), 250); }}
            >
              <span className={styles.optionIcon}>📐</span>
              <span className={styles.optionLabel}>Aanbouw</span>
              <span className={styles.optionDesc}>Uitbreiding begane grond</span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className={styles.sliderContainer}>
            <div className={styles.m2Value}>{m2} m²</div>
            <input 
              type="range" 
              min="10" max="100" step="5" 
              value={m2} 
              onChange={(e) => setM2(parseInt(e.target.value))}
              className={styles.rangeSlider}
            />
            <div className={styles.sliderLabels}>
              <span>Klein (10m²)</span>
              <span>Groot (100m²)</span>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className={styles.optionsGrid}>
            <button 
              className={`${styles.optionCard} ${finish === 'Casco' ? styles.selected : ''}`}
              onClick={() => { setFinish('Casco'); setTimeout(() => setStep(4), 250); }}
            >
              <span className={styles.optionIcon}>🔨</span>
              <span className={styles.optionLabel}>Casco</span>
              <span className={styles.optionDesc}>Wind- en waterdicht (zelf afbouwen in binnenzijde)</span>
            </button>
            <button 
              className={`${styles.optionCard} ${finish === 'Sleutelklaar' ? styles.selected : ''}`}
              onClick={() => { setFinish('Sleutelklaar'); setTimeout(() => setStep(4), 250); }}
            >
              <span className={styles.optionIcon}>🔑</span>
              <span className={styles.optionLabel}>Sleutelklaar</span>
              <span className={styles.optionDesc}>Volledig afgewerkt inclusief stucwerk en installaties</span>
            </button>
          </div>
        )}

        {step === 4 && (
          <div className={styles.inputGroupContainer}>
            <label className={styles.label}>In welke regio wilt u bouwen?</label>
            <div className={styles.optionsGrid}>
              <button 
                type="button"
                className={`${styles.optionCard} ${city === 'Amsterdam' ? styles.selected : ''}`}
                onClick={() => { setCity('Amsterdam'); setTimeout(() => setStep(5), 250); }}
                style={{ padding: '1.25rem' }}
              >
                <span className={styles.optionLabel}>Amsterdam</span>
              </button>
              <button 
                type="button"
                className={`${styles.optionCard} ${city === 'Utrecht' ? styles.selected : ''}`}
                onClick={() => { setCity('Utrecht'); setTimeout(() => setStep(5), 250); }}
                style={{ padding: '1.25rem' }}
              >
                <span className={styles.optionLabel}>Utrecht</span>
              </button>
              <button 
                type="button"
                className={`${styles.optionCard} ${city === 'Almere' ? styles.selected : ''}`}
                onClick={() => { setCity('Almere'); setTimeout(() => setStep(5), 250); }}
                style={{ padding: '1.25rem' }}
              >
                <span className={styles.optionLabel}>Almere</span>
              </button>
              <button 
                type="button"
                className={`${styles.optionCard} ${city === 'Anders' ? styles.selected : ''}`}
                onClick={() => { setCity('Anders'); setTimeout(() => setStep(5), 250); }}
                style={{ padding: '1.25rem' }}
              >
                <span className={styles.optionLabel}>Anders</span>
              </button>
            </div>
            <p className={styles.hint}>Wij werken door heel Nederland met een focus in de Randstad.</p>
          </div>
        )}

        {step === 5 && (
          <div className={styles.finalStep}>
            <div className={styles.resultBox}>
              <h3 className={styles.resultLabel}>Geschatte Investering:</h3>
              <div className={styles.priceRange}>
                €{(calculatePriceRange().min / 1000).toFixed(0)}k - €{(calculatePriceRange().max / 1000).toFixed(0)}k
              </div>
              <p className={styles.resultDisclaimer}>Dit is een indicatie o.b.v {m2}m² {projectType} ({finish}). Voor een exacte offerte kijken we naar uw specifieke woning.</p>
              
              <div className={styles.roiSection}>
                <h4 className={styles.roiTitle}>Wil je weten wat de extra m² ongeveer opbrengt bij verkoop?</h4>
                <div className={styles.roiInputGroup}>
                  <input 
                    type="text" 
                    placeholder="Postcode (bijv. 1011AB)" 
                    value={postcode} 
                    onChange={e => setPostcode(e.target.value)} 
                    className={styles.input} 
                    style={{ flex: 1, marginBottom: 0 }}
                  />
                  <Button onClick={calculateRoi} variant="secondary" type="button" disabled={postcode.length < 4}>Bereken Waarde</Button>
                </div>
                {calculatedRoi && m2Price !== null && (
                  <div className={styles.roiResult}>
                    In uw regio is de gemiddelde vierkantemeterprijs ca. <strong>€{m2Price.toLocaleString('nl-NL')}</strong>.<br/>
                    De toevoeging van {m2}m² levert een verwachte waardestijging op van rond de:<br/>
                    <span className={styles.roiValue}>€{(m2Price * m2).toLocaleString('nl-NL')}</span>
                  </div>
                )}
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.leadForm}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Naam</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>E-mailadres</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className={styles.input} />
              </div>
              <Button type="submit" variant="primary" className={styles.submitBtn} isLoading={isSubmitting}>
                {isSubmitting ? 'Bezig met verzenden...' : 'Verstuur aanvraag & ontvang specificatie'}
              </Button>
            </form>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        {step > 1 && step < 6 && (
          <Button onClick={handlePrev} variant="outline" type="button">Vorige</Button>
        )}
        
        {step === 2 && <Button onClick={handleNext} variant="primary" type="button">Volgende</Button>}
      </div>
    </div>
    </>
  );
};
