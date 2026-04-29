import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Scene7Reveal({ onNext, audio }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    audio?.stopAmbient();
    audio?.playReveal();

    const p1 = setTimeout(() => setPhase(1), 1500);
    const p2 = setTimeout(() => { setPhase(2); audio?.playBeep(110); }, 4000);
    const p3 = setTimeout(() => setPhase(3), 5500);
    const next = setTimeout(() => onNext(), 8000);

    return () => { clearTimeout(p1); clearTimeout(p2); clearTimeout(p3); clearTimeout(next); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full flex items-center justify-center"
      style={{ background: '#000' }}
    >
      {/* Eye symbol */}
      <motion.div
        initial={{ opacity: 0, scale: 2 }}
        animate={{ opacity: phase >= 0 ? 0.05 : 0, scale: 1 }}
        transition={{ duration: 3 }}
        style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1,
        }}
      >
        <svg width="600" height="300" viewBox="0 0 600 300" fill="none">
          <ellipse cx="300" cy="150" rx="280" ry="130" stroke="#00ff41" strokeWidth="1"/>
          <circle cx="300" cy="150" r="80" stroke="#00ff41" strokeWidth="1"/>
          <circle cx="300" cy="150" r="30" fill="#00ff41" opacity="0.3"/>
        </svg>
      </motion.div>

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '40px' }}>
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              key="line1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{
                fontFamily: '"Orbitron", monospace',
                fontSize: 'clamp(24px, 5vw, 42px)',
                color: '#00ff41',
                letterSpacing: '0.2em',
                textShadow: '0 0 40px rgba(0,255,65,0.4)',
                marginBottom: '20px',
              }}
            >
              You are not alone.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pause line */}
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              width: '40px', height: '1px', background: 'rgba(0,255,65,0.3)',
              margin: '24px auto', transition: 'all 1s',
            }}
          />
        )}

        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              key="line2"
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{
                fontFamily: '"Orbitron", monospace',
                fontSize: 'clamp(20px, 4vw, 34px)',
                color: 'rgba(0,180,40,0.9)',
                letterSpacing: '0.15em',
                textShadow: '0 0 30px rgba(0,255,65,0.3)',
              }}
            >
              You were never alone.
            </motion.div>
          )}
        </AnimatePresence>

        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{ marginTop: '40px', fontFamily: '"Share Tech Mono", monospace', fontSize: '11px', color: 'rgba(0,255,65,0.25)', letterSpacing: '0.2em' }}
          >
            ——— END OF TRANSMISSION ———
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
