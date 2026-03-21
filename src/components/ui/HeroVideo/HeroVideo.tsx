'use client';

import React, { useRef, useEffect } from 'react';
import styles from './HeroVideo.module.css';

export const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // Speel the video in slow motion af
    }
  }, []);

  return (
    <video 
      ref={videoRef}
      autoPlay 
      loop 
      muted 
      playsInline 
      className={styles.bgVideo}
    >
      <source src="/process-bg.mp4" type="video/mp4" />
    </video>
  );
};
