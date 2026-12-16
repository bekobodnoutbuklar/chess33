import type { SoundState } from '../types';

export function createSoundState(): SoundState {
  return {
    enabled: true,
    move: null,
    capture: null,
    check: null,
    gameEnd: null,
    audioContext: null,
  };
}

export function initSounds(soundState: SoundState): void {
  if (typeof window === 'undefined') return;
  
  try {
    soundState.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  } catch {
    console.warn('Web Audio API not supported');
  }
}

function playTone(soundState: SoundState, frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3): void {
  if (!soundState.enabled || !soundState.audioContext) return;
  
  try {
    const ctx = soundState.audioContext;
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Silently fail if audio fails
  }
}

export function playSound(soundState: SoundState, type: 'move' | 'capture' | 'check' | 'gameEnd'): void {
  if (!soundState.enabled) return;
  
  switch (type) {
    case 'move':
      playTone(soundState, 523.25, 0.1, 'sine', 0.2);
      break;
    case 'capture':
      playTone(soundState, 392.00, 0.15, 'square', 0.25);
      break;
    case 'check':
      playTone(soundState, 659.25, 0.2, 'triangle', 0.3);
      setTimeout(() => playTone(soundState, 523.25, 0.2, 'triangle', 0.3), 100);
      break;
    case 'gameEnd':
      playTone(soundState, 523.25, 0.3, 'sine', 0.3);
      setTimeout(() => playTone(soundState, 659.25, 0.3, 'sine', 0.3), 150);
      setTimeout(() => playTone(soundState, 783.99, 0.5, 'sine', 0.3), 300);
      break;
  }
}

export function toggleSound(soundState: SoundState): boolean {
  soundState.enabled = !soundState.enabled;
  return soundState.enabled;
}