// Simple Web Audio API sound effects
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Audio not available
  }
}

export const sounds = {
  correct: () => {
    playTone(523, 0.15, 'sine', 0.25); // C5
    setTimeout(() => playTone(659, 0.15, 'sine', 0.25), 100); // E5
    setTimeout(() => playTone(784, 0.25, 'sine', 0.3), 200); // G5
  },
  
  wrong: () => {
    playTone(200, 0.3, 'sawtooth', 0.2);
    setTimeout(() => playTone(150, 0.4, 'sawtooth', 0.2), 150);
  },
  
  click: () => {
    playTone(800, 0.08, 'sine', 0.15);
  },
  
  move: () => {
    playTone(400, 0.1, 'sine', 0.15);
  },
  
  win: () => {
    const notes = [523, 587, 659, 698, 784, 880, 988, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.2, 'sine', 0.25), i * 80);
    });
  },
  
  lose: () => {
    const notes = [400, 350, 300, 250, 200, 150];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.3, 'sawtooth', 0.15), i * 120);
    });
  },
  
  bonus: () => {
    playTone(660, 0.1, 'sine', 0.2);
    setTimeout(() => playTone(880, 0.1, 'sine', 0.2), 80);
    setTimeout(() => playTone(1100, 0.2, 'sine', 0.25), 160);
  },
  
  dice: () => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => playTone(300 + Math.random() * 500, 0.08, 'square', 0.1), i * 60);
    }
  },
  
  timer: () => {
    playTone(1000, 0.05, 'sine', 0.1);
  },
  
  flip: () => {
    playTone(600, 0.08, 'sine', 0.12);
  },
  
  match: () => {
    playTone(440, 0.1, 'sine', 0.2);
    setTimeout(() => playTone(660, 0.15, 'sine', 0.25), 100);
  },
};

export function useSounds() {
  return sounds;
}
