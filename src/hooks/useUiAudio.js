import { useEffect, useRef, useState } from 'react';

const useUiAudio = () => {
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const stored = window.localStorage.getItem('ui-sound-muted');
      return stored ? stored === 'true' : false;
    } catch {
      return false;
    }
  });

  const audioCtxRef = useRef(null);
  const reducedMotionRef = useRef(false);
  const lastHoverPlayRef = useRef(0);
  const isUnlockedRef = useRef(false);
  const ambientNodesRef = useRef(null);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('ui-sound-muted', String(isMuted));
    } catch {
      // Ignore persistence errors.
    }
  }, [isMuted]);

  const ensureAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playTone = (frequency, duration = 0.06, type = 'sine', gainValue = 0.025) => {
    if (isMuted || reducedMotionRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  };

  const stopAmbient = () => {
    const nodes = ambientNodesRef.current;
    const ctx = audioCtxRef.current;
    if (!nodes || !ctx) return;

    const now = ctx.currentTime;
    try {
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
      nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      nodes.oscA.stop(now + 0.2);
      nodes.oscB.stop(now + 0.2);
      nodes.lfo.stop(now + 0.2);
    } catch {
      // Safe no-op on repeated stop calls.
    }
    ambientNodesRef.current = null;
  };

  const startAmbient = () => {
    if (isMuted || reducedMotionRef.current) return;
    if (ambientNodesRef.current) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    if (!isUnlockedRef.current) return;

    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.value = 980;
    filter.Q.value = 0.9;

    // Soft "air-pad" style ambient bed.
    oscA.type = 'sine';
    oscB.type = 'triangle';
    oscA.frequency.value = 110;   // A2
    oscB.frequency.value = 164.81; // E3

    lfo.type = 'sine';
    lfo.frequency.value = 0.08; // slow breathing motion
    lfoGain.gain.value = 0.0018;

    const now = ctx.currentTime;
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.0052, now + 1.2);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);

    oscA.start(now);
    oscB.start(now);
    lfo.start(now);

    ambientNodesRef.current = { masterGain, oscA, oscB, lfo };
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        stopAmbient();
      }
      if (!nextMuted && !reducedMotionRef.current) {
        const ctx = ensureAudioContext();
        if (ctx) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const now = ctx.currentTime;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(740, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.02, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.08);
        }
        startAmbient();
      }
      return nextMuted;
    });
  };

  const playHover = () => {
    const now = Date.now();
    if (now - lastHoverPlayRef.current < 250) return;
    lastHoverPlayRef.current = now;
    playTone(480, 0.04, 'triangle', 0.015);
  };

  const playClick = () => playTone(620, 0.07, 'sine', 0.02);

  useEffect(() => {
    const unlockAudio = () => {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      isUnlockedRef.current = true;
      if (!isMuted && !reducedMotionRef.current) {
        startAmbient();
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('touchstart', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      stopAmbient();
    };
  }, [isMuted]);

  useEffect(() => {
    if (isMuted) {
      stopAmbient();
    } else {
      startAmbient();
    }
    // Intentionally tied to mute changes only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMuted]);

  return {
    isMuted,
    toggleMute,
    playHover,
    playClick,
  };
};

export default useUiAudio;
