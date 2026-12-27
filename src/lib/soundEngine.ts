import type { SwitchType } from "@/components/products/keyboard/keyboardSchema";

class SwitchSoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playKeyDown(switchType: SwitchType = "linear", pitchJitter = 1) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12 * pitchJitter;

    // 1. Short filtered noise burst for keycap bottom-out ("thock")
    const bufferSize = Math.floor(ctx.sampleRate * 0.035);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(
      (switchType === "linear" ? 520 : switchType === "tactile" ? 780 : 1200) *
        jitter,
      now
    );
    filter.Q.setValueAtTime(1.4, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.28, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // 2. Low-end body resonance ("thock" body)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = "triangle";
    const baseFreq =
      switchType === "linear" ? 155 : switchType === "tactile" ? 195 : 230;
    bodyOsc.frequency.setValueAtTime(baseFreq * jitter, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(65, now + 0.04);

    bodyGain.gain.setValueAtTime(0.22, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.05);

    // 3. Tactile bump or Clicky leaf snap
    if (switchType === "tactile" || switchType === "clicky") {
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = switchType === "clicky" ? "square" : "sine";
      const snapFreq = switchType === "clicky" ? 3100 * jitter : 1450 * jitter;
      snapOsc.frequency.setValueAtTime(snapFreq, now);
      snapOsc.frequency.exponentialRampToValueAtTime(
        snapFreq * 0.45,
        now + (switchType === "clicky" ? 0.018 : 0.012)
      );

      snapGain.gain.setValueAtTime(
        switchType === "clicky" ? 0.11 : 0.06,
        now
      );
      snapGain.gain.exponentialRampToValueAtTime(
        0.001,
        now + (switchType === "clicky" ? 0.02 : 0.015)
      );

      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.022);
    }
  }
}

export const soundEngine = new SwitchSoundEngine();
