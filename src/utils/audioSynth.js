// Procedural Web Audio Ambient Sound Generator for Musafir Café
// Creates peaceful rain, cozy fireside crackle, and gentle bell chimes with zero external audio assets

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.currentMode = 'rain'; // 'rain' | 'fireside' | 'chimes'
    this.volume = 0.25;
    this.nodes = [];
    this.chimeInterval = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  createNoiseBuffer() {
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    // Pink / Brown noise filter generator
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Gain compensation
    }
    return noiseBuffer;
  }

  playChime() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    
    // Peaceful harmonic pentatonic frequencies
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    const freq = freqs[Math.floor(Math.random() * freqs.length)];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(this.volume * 0.15, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 3.6);
  }

  start(mode = 'rain') {
    this.initContext();
    this.stop();
    this.currentMode = mode;
    this.isPlaying = true;

    const noiseBuffer = this.createNoiseBuffer();
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    // Master Gain
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 1.5);

    // Filters depending on mode
    if (mode === 'rain') {
      const filter1 = this.ctx.createBiquadFilter();
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(1200, this.ctx.currentTime);

      const filter2 = this.ctx.createBiquadFilter();
      filter2.type = 'highpass';
      filter2.frequency.setValueAtTime(250, this.ctx.currentTime);

      noiseSource.connect(filter1);
      filter1.connect(filter2);
      filter2.connect(masterGain);
    } else if (mode === 'fireside') {
      const filter1 = this.ctx.createBiquadFilter();
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(450, this.ctx.currentTime);

      noiseSource.connect(filter1);
      filter1.connect(masterGain);
    }

    masterGain.connect(this.ctx.destination);
    noiseSource.start();

    this.nodes = [noiseSource, masterGain];

    // Periodic gentle chimes every 7-14 seconds
    this.chimeInterval = setInterval(() => {
      if (this.isPlaying) {
        this.playChime();
      }
    }, 9000);
  }

  stop() {
    if (this.chimeInterval) {
      clearInterval(this.chimeInterval);
      this.chimeInterval = null;
    }
    this.nodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {
        // ignore
      }
    });
    this.nodes = [];
    this.isPlaying = false;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    const masterGain = this.nodes[1];
    if (masterGain && this.ctx) {
      masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.1);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start(this.currentMode);
      return true;
    }
  }
}

export const ambientSound = new AmbientAudioEngine();
