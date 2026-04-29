import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene8Ending({ onRestart }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const p1 = setTimeout(() => setPhase(1), 1000);
    const p2 = setTimeout(() => setPhase(2), 3000);
    const p3 = setTimeout(() => setPhase(3), 5000);
    return () => { clearTimeout(p1); clearTimeout(p2); clearTimeout(p3); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full flex flex-col items-center justify-center"
      style={{ background: '#000' }}
    >
      <div style={{ textAlign: 'center', padding: '40px', zIndex: 10 }}>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            style={{
              fontFamily: '"Share Tech Mono", monospace', fontSize: '11px',
              color: 'rgba(0,255,65,0.3)', letterSpacing: '0.2em', marginBottom: '48px',
            }}
          >
            SESSION TERMINATED
          </motion.div>
        )}

        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            style={{ marginBottom: '48px' }}
          >
            <div style={{
              fontFamily: '"Orbitron", monospace',
              fontSize: 'clamp(14px, 3vw, 18px)',
              color: 'rgba(0,255,65,0.6)',
              letterSpacing: '0.3em',
              lineHeight: '2',
            }}>
              Continue being watched?
            </div>
          </motion.div>
        )}

        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <button
              className="btn-surv"
              onClick={onRestart}
              style={{ letterSpacing: '0.3em' }}
            >
              [ RESTART ]
            </button>
          </motion.div>
        )}
      </div>

      {/* Minimal blink dot */}
      <motion.div
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        style={{
          position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
          width: '4px', height: '4px', borderRadius: '50%', background: '#00ff41',
        }}
      />
    </motion.div>
  );
}
