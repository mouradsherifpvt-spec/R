import confetti from 'canvas-confetti';
import { sounds } from './audio';

// Fire a mini surprise burst
export function triggerMiniConfetti(x?: number, y?: number) {
  sounds.playPop();
  
  const originX = x !== undefined ? x / window.innerWidth : Math.random() * 0.8 + 0.1;
  const originY = y !== undefined ? y / window.innerHeight : Math.random() * 0.8 + 0.1;

  confetti({
    particleCount: Math.floor(Math.random() * 25) + 15,
    spread: Math.floor(Math.random() * 50) + 40,
    origin: { x: originX, y: originY },
    colors: ['#f43f5e', '#e11d48', '#fbbf24', '#f59e0b', '#8b5cf6', '#a855f7', '#ec4899', '#38bdf8'],
    scalar: 0.8,
    ticks: 120,
    disableForReducedMotion: true
  });
}

// Romantic Rose Gold & Royal Gold special burst
export function triggerRomanticConfetti() {
  sounds.playTwinkle();

  confetti({
    particleCount: 50,
    angle: 60,
    spread: 70,
    origin: { x: 0 },
    colors: ['#ffe4e6', '#fecdd3', '#fda4af', '#f43f5e', '#fbbf24', '#f59e0b'],
    scalar: 1.1
  });
  
  confetti({
    particleCount: 50,
    angle: 120,
    spread: 70,
    origin: { x: 1 },
    colors: ['#ffe4e6', '#fecdd3', '#fda4af', '#f43f5e', '#fbbf24', '#f59e0b'],
    scalar: 1.1
  });
}

// Big level success fireworks
export function triggerSuccessFireworks() {
  sounds.playSuccess();
  
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
}

// Massive Grand Final Celebration Shower
export function triggerGrandCelebration() {
  sounds.playSuccess();

  const count = 300;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 260,
    startVelocity: 55,
    colors: ['#f43f5e', '#fbbf24', '#8b5cf6', '#ec4899', '#ffffff']
  });
  fire(0.2, {
    spread: 120,
    colors: ['#e11d48', '#f59e0b']
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    colors: ['#ffe4e6', '#fecdd3', '#fda4af']
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}
