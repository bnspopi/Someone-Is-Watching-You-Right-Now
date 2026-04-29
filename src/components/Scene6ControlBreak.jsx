import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Scene6ControlBreak({ onNext, audio }) {
  const [phase, setPhase] = useState(0);
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    audio?.playAlert();
    
    const p1 = setTimeout(() => setPhase(1), 800);
    const p2 = setTimeout(() => { setPhase(2); audio?.playStatic(); }, 2500);
    const p3 = setTimeout(() => { setPhase(3); setLocked(false); }, 4500);
    const next = setTimeout(() => onNext(), 6500);

    return () => { clearTimeout(p1); clearTimeout(p2); clearTimeout(p3); clearTimeout(next); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scale: locked ? 1.04 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-full flex items-center justify-center"
      style={{ background: '#000', overflow: 'hidden' }}
    >
      {/* Static flicker background */}
      <motion.div
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ repeat: Infinity, duration: 0.3 }}
        style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(0deg, rgba(0,255,65,0.03) 0px, transparent 2px, transparent 4px)',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '40px' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="init"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              style={{ fontFamily: '"Share Tech Mono", monospace', color: 'rgba(0,255,65,0.4)', fontSize: '12px', letterSpacing: '0.2em' }}
            >
              INTERRUPT SEQUENCE
            </motion.div>
          )}

          {phase >= 1 && phase < 2 && (
            <motion.div
              key="wait"
              initial={{ opacity: 0, scale: 3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              style={{ fontFamily: '"Orbitron", monospace', fontSize: '80px', fontWeight: '900', color: '#00ff41', letterSpacing: '0.3em', textShadow: '0 0 40px rgba(0,255,65,0.8)' }}
            >
              WAIT.
            </motion.div>
          )}

          {phase >= 2 && (
            <motion.div key="content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
              <motion.div
                initial={{ opacity: 0, scale: 3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                style={{ fontFamily: '"Orbitron", monospace', fontSize: '60px', fontWeight: '900', color: '#00ff41', letterSpacing: '0.2em', textShadow: '0 0 40px rgba(0,255,65,0.8)' }}
              >
                WAIT.
              </motion.div>

              {phase >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '12px', color: 'rgba(0,255,65,0.5)', letterSpacing: '0.2em', marginBottom: '24px' }}>
                    ——— SYSTEM MESSAGE ———
                  </div>
                  <div style={{ fontFamily: '"Orbitron", monospace', fontSize: '22px', color: 'rgba(0,200,50,0.9)', letterSpacing: '0.15em', lineHeight: '1.6' }}>
                    You allowed this.
                  </div>
                  {phase >= 3 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '11px', color: 'rgba(0,255,65,0.35)', marginTop: '16px', letterSpacing: '0.1em' }}
                    >
                      You accepted the terms. You continued.
                    </motion.div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lock indicator */}
        {locked && phase >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'absolute', bottom: '-60px', left: '50%', transform: 'translateX(-50%)',
              fontFamily: '"Share Tech Mono", monospace', fontSize: '10px',
              color: 'rgba(255,0,34,0.5)', letterSpacing: '0.15em',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            <span className="blink">■</span>
            <span>INTERACTION LOCKED</span>
          </motion.div>
        )}
      </div>

      {/* Red flash border */}
      {phase >= 1 && (
        <motion.div
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{
            position: 'absolute', inset: 0,
            border: '2px solid rgba(255,0,34,0.5)',
            pointerEvents: 'none', zIndex: 5,
          }}
        />
      )}
    </motion.div>
  );
}
