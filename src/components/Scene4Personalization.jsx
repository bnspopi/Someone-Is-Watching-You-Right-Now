import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SurveillanceBG from './SurveillanceBG';

const messages = [
  { text: 'You are alone right now.', delay: 1000 },
  { text: 'You checked your phone recently.', delay: 3000 },
  { text: 'You have been sitting for a while.', delay: 5000 },
  { text: 'You think no one can see you.', delay: 7000 },
  { text: 'You are still here.', delay: 9000 },
];

export default function Scene4Personalization({ onNext, audio }) {
  const [shown, setShown] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const timers = messages.map((msg, i) =>
      setTimeout(() => {
        setShown(prev => [...prev, i]);
        audio?.playBeep(300 + i * 30);
      }, msg.delay)
    );
    const next = setTimeout(() => onNext(), 11500);

    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);

    return () => { timers.forEach(clearTimeout); clearTimeout(next); window.removeEventListener('mousemove', onMove); };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full flex flex-col items-center justify-center"
      style={{ background: '#000' }}
    >
      <SurveillanceBG variant="camfeed" opacity={0.25} />

      {/* Cursor light effect */}
      <div style={{
        position: 'fixed',
        left: mousePos.x, top: mousePos.y,
        width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(0,255,65,0.04) 0%, transparent 70%)',
        transform: 'translate(-50%,-50%)',
        pointerEvents: 'none', zIndex: 5,
        transition: 'left 0.1s, top 0.1s',
      }} />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '520px', padding: '0 24px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontFamily: '"Share Tech Mono", monospace', fontSize: '10px',
            color: 'rgba(0,255,65,0.35)', letterSpacing: '0.2em',
            marginBottom: '40px', borderBottom: '1px solid rgba(0,255,65,0.1)', paddingBottom: '12px',
          }}
        >
          BEHAVIORAL ANALYSIS — REAL TIME
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AnimatePresence>
            {messages.map((msg, i) => shown.includes(i) && (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30, filter: 'blur(4px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}
              >
                <span style={{ color: 'rgba(0,255,65,0.4)', fontFamily: '"Share Tech Mono", monospace', fontSize: '12px', marginTop: '4px', flexShrink: 0 }}>
                  [{String(i + 1).padStart(2, '0')}]
                </span>
                <span style={{
                  fontFamily: i === 4 ? '"Orbitron", monospace' : '"Share Tech Mono", monospace',
                  fontSize: i === 4 ? '20px' : '16px',
                  color: i === 4 ? '#00ff41' : 'rgba(0,200,50,0.9)',
                  letterSpacing: i === 4 ? '0.1em' : '0.02em',
                  lineHeight: '1.4',
                  textShadow: i === 4 ? '0 0 20px rgba(0,255,65,0.4)' : 'none',
                }}>
                  {msg.text}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Radar mini */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2 }}
          style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', width: '80px', height: '80px' }}
        >
          <SurveillanceBG variant="radar" opacity={0.8} />
        </motion.div>
      </div>

      {/* Corner info */}
      <div style={{ position: 'absolute', bottom: 20, left: 20, fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.3)', zIndex: 10 }}>
        CURSOR POS: {Math.round(mousePos.x)}, {Math.round(mousePos.y)}
      </div>
      <div style={{ position: 'absolute', top: 20, right: 20, fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.3)', zIndex: 10 }}>
        <span className="rec-dot" style={{ color: '#ff0022' }}>●</span> MONITORING
      </div>
    </motion.div>
  );
}
