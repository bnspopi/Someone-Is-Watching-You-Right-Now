import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SurveillanceBG from './SurveillanceBG';

export default function Scene5Escalation({ onNext, audio }) {
  const [phase, setPhase] = useState(0);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    audio?.playHeartbeat();
    audio?.playAmbient();

    const p1 = setTimeout(() => setPhase(1), 1000);
    const p2 = setTimeout(() => { setPhase(2); audio?.playGlitch(); setShake(true); setTimeout(() => setShake(false), 500); }, 3000);
    const p3 = setTimeout(() => setPhase(3), 5000);
    const p4 = setTimeout(() => { audio?.playAlert(); setShake(true); }, 6500);
    const next = setTimeout(() => { audio?.stopHeartbeat(); onNext(); }, 8000);

    return () => { clearTimeout(p1); clearTimeout(p2); clearTimeout(p3); clearTimeout(p4); clearTimeout(next); audio?.stopHeartbeat(); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'brightness(0)' }}
      className={`relative w-full h-full flex items-center justify-center ${shake ? 'screen-shake' : ''} screen-flicker`}
      style={{ background: '#000' }}
    >
      <SurveillanceBG variant="radar" opacity={0.6} />

      {/* Dark overlay that pulses */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)',
          zIndex: 5,
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '24px' }}>
        {/* Lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'center' }}>
          {phase >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '15px', color: 'rgba(0,200,50,0.8)', letterSpacing: '0.15em' }}
            >
              <span style={{ color: 'rgba(0,255,65,0.4)' }}>STATUS: </span>
              <span>OBSERVING SUBJECT</span>
            </motion.div>
          )}

          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ fontFamily: '"Orbitron", monospace', fontSize: '26px', color: '#00ff41', letterSpacing: '0.2em', textShadow: '0 0 30px rgba(0,255,65,0.6)' }}
            >
              WE ARE OBSERVING.
            </motion.div>
          )}

          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'] }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: '"Orbitron", monospace', fontSize: '26px', color: '#ff0022', letterSpacing: '0.2em', textShadow: '0 0 30px rgba(255,0,34,0.6)' }}
            >
              WE ARE RECORDING.
            </motion.div>
          )}
        </div>

        {/* Data stream */}
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              marginTop: '48px',
              fontFamily: '"Share Tech Mono", monospace', fontSize: '10px',
              color: 'rgba(0,255,65,0.3)', letterSpacing: '0.05em',
              lineHeight: '1.6', textAlign: 'left', maxWidth: '400px',
            }}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px' }}>
                <span style={{ color: 'rgba(0,255,65,0.2)' }}>{String(i).padStart(4, '0')}:</span>
                <span>{Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join(' ')}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Heartbeat line */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 1 ? 0.6 : 0 }}
        style={{ position: 'absolute', bottom: '60px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
        width="300" height="40" viewBox="0 0 300 40"
      >
        <motion.polyline
          points="0,20 40,20 50,5 60,35 70,10 80,30 90,20 300,20"
          stroke="#00ff41" strokeWidth="1.5" fill="none"
          strokeDasharray="300"
          animate={{ strokeDashoffset: [-300, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        />
      </motion.svg>

      {/* Top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', zIndex: 10 }}>
        <span style={{ color: 'rgba(0,255,65,0.4)' }}>DEEP SURVEILLANCE PROTOCOL</span>
        <span style={{ color: '#ff0022' }} className="blink-fast">⚠ TRACKING ACTIVE</span>
      </div>
    </motion.div>
  );
}
