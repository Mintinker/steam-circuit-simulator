class AudioEngine {
  private ctx: AudioContext | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Pure sine wave tone helper
  private tone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.1) {
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play failed:', e);
    }
  }

  // Play a bouncy select click
  playClick() {
    this.tone(1200, 0.05, 'sine', 0.12);
  }

  // Play a physical toggle/switch snap
  playSwitch() {
    this.tone(600, 0.02, 'triangle', 0.15);
    setTimeout(() => this.tone(300, 0.04, 'sine', 0.1), 15);
  }

  // Play alligator clip jaw snapping shut
  playSnap() {
    this.tone(180, 0.08, 'triangle', 0.2);
    setTimeout(() => this.tone(900, 0.02, 'sine', 0.08), 5);
  }

  // Play a beautiful ascending major chord on success
  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.tone(freq, 0.3, 'sine', 0.08);
      }, idx * 100);
    });
  }

  // Play a disappointed buzzer sound
  playError() {
    this.tone(180, 0.25, 'sawtooth', 0.08);
    setTimeout(() => {
      this.tone(150, 0.25, 'sawtooth', 0.08);
    }, 120);
  }

  // Start or stop a low hum when electricity flows
  setHum(active: boolean) {
    try {
      this.init();
      if (!this.ctx) return;

      if (active) {
        if (this.humOsc) return; // Already running

        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        // 60Hz and 120Hz electricity hum
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(60, this.ctx.currentTime);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(120, this.ctx.currentTime);

        gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.3); // Fade in

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc1.start();
        osc2.start();

        this.humOsc = osc1; // Keep reference to shut down
        this.humGain = gainNode;

        // Custom property to stop second oscillator
        (this.humOsc as any)._secondaryOsc = osc2;
      } else {
        if (this.humGain && this.ctx) {
          const currentGain = this.humGain;
          const currentOsc = this.humOsc;
          
          currentGain.gain.cancelScheduledValues(this.ctx.currentTime);
          currentGain.gain.setValueAtTime(currentGain.gain.value, this.ctx.currentTime);
          currentGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1); // Fade out

          setTimeout(() => {
            try {
              if (currentOsc) {
                currentOsc.stop();
                if ((currentOsc as any)._secondaryOsc) {
                  (currentOsc as any)._secondaryOsc.stop();
                }
              }
            } catch (err) {}
          }, 150);
        }
        this.humOsc = null;
        this.humGain = null;
      }
    } catch (e) {
      console.warn('Hum audio failed:', e);
    }
  }
}

export const audio = new AudioEngine();
