import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';

const AudioManager = forwardRef(function AudioManager({ muted }, ref) {
  const ctxRef = useRef(null);
  const nodesRef = useRef({});

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  };

  const playTone = (freq, type, duration, volume = 0.05, startDelay = 0) => {
    if (muted) return;
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startDelay);
      gain.gain.setValueAtTime(0, ctx.currentTime + startDelay);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startDelay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startDelay + duration);
      osc.start(ctx.currentTime + startDelay);
      osc.stop(ctx.currentTime + startDelay + duration);
    } catch(e) {}
  };

  const playNoise = (duration, volume = 0.02, startDelay = 0) => {
    if (muted) return;
    try {
      const ctx = getCtx();
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const gain = ctx.createGain();
      src.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(volume, ctx.currentTime + startDelay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startDelay + duration);
      src.start(ctx.currentTime + startDelay);
      src.stop(ctx.currentTime + startDelay + duration);
    } catch(e) {}
  };

  const playAmbient = () => {
    if (muted) return;
    try {
      const ctx = getCtx();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine'; osc2.type = 'sine';
      osc1.frequency.value = 55; osc2.frequency.value = 58;
      osc1.connect(gain); osc2.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.value = 0.02;
      osc1.start(); osc2.start();
      nodesRef.current.ambient = { osc1, osc2, gain };
    } catch(e) {}
  };

  const stopAmbient = () => {
    try {
      if (nodesRef.current.ambient) {
        nodesRef.current.ambient.osc1.stop();
        nodesRef.current.ambient.osc2.stop();
        nodesRef.current.ambient = null;
      }
    } catch(e) {}
  };

  const playHeartbeat = () => {
    if (muted) return;
    try {
      const ctx = getCtx();
      const beat = () => {
        playTone(60, 'sine', 0.12, 0.08);
        setTimeout(() => playTone(50, 'sine', 0.1, 0.06), 150);
      };
      beat();
      const interval = setInterval(() => {
        if (muted) { clearInterval(interval); return; }
        beat();
      }, 900);
      nodesRef.current.heartbeatInterval = interval;
    } catch(e) {}
  };

  const stopHeartbeat = () => {
    if (nodesRef.current.heartbeatInterval) {
      clearInterval(nodesRef.current.heartbeatInterval);
      nodesRef.current.heartbeatInterval = null;
    }
  };

  useImperativeHandle(ref, () => ({
    playShutter: () => {
      playNoise(0.08, 0.15);
      playTone(200, 'square', 0.05, 0.08);
    },
    playGlitch: () => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => playNoise(0.05, 0.1), i * 80);
        setTimeout(() => playTone(800 + Math.random() * 400, 'square', 0.04, 0.05), i * 80 + 20);
      }
    },
    playStatic: () => playNoise(0.3, 0.08),
    playBeep: (freq = 440) => playTone(freq, 'sine', 0.15, 0.1),
    playAlert: () => {
      playTone(880, 'square', 0.1, 0.12);
      setTimeout(() => playTone(660, 'square', 0.1, 0.12), 120);
    },
    playAmbient,
    stopAmbient,
    playHeartbeat,
    stopHeartbeat,
    playGranted: () => {
      playTone(523, 'sine', 0.15, 0.1);
      setTimeout(() => playTone(659, 'sine', 0.15, 0.1), 160);
      setTimeout(() => playTone(784, 'sine', 0.2, 0.1), 320);
    },
    playReveal: () => {
      playTone(110, 'sine', 1.5, 0.08);
      playNoise(0.5, 0.04);
    },
  }), [muted]);

  useEffect(() => {
    return () => {
      stopAmbient();
      stopHeartbeat();
    };
  }, []);

  return null;
});

export default AudioManager;
