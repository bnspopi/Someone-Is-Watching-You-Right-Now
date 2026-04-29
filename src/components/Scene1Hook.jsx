import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SurveillanceBG from './SurveillanceBG';

const lines = [
  { text: 'INITIALIZING...', delay: 0 },
  { text: 'Camera access detected…', delay: 1200 },
  { text: 'Scanning environment…', delay: 2800 },
  { text: 'Initializing surveillance…', delay: 4200 },
  { text: 'Connection established.', delay: 5600 },
];

export default function Scene1Hook({ onNext, audio }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    audio?.playShutter();
    audio?.playAmbient();

    const timers = lines.map((line, i) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
        if (i === 1) audio?.playShutter();
        if (i === 3) { audio?.playGlitch(); setGlitch(true); setTimeout(() => setGlitch(false), 400); }
      }, line.delay)
    );

    const nextTimer = setTimeout(() => onNext(), 7500);
    return () => { timers.forEach(clearTimeout); clearTimeout(nextTimer); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`relative w-full h-full flex flex-col items-center justify-center ${glitch ? 'screen-shake' : ''}`}
      style={{ background: '#000' }}
    >
      <SurveillanceBG variant="grid" opacity={0.4} />

      <div className="relative z-10 w-full max-w-lg px-8 text-center">
        {/* Camera icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="mb-8 flex justify-center"
        >
          <svg width="60" height="44" viewBox="0 0 60 44" fill="none">
            <rect x="2" y="10" width="36" height="24" rx="2" stroke="#00ff41" strokeWidth="1.5"/>
            <path d="M38 18L56 8V36L38 26V18Z" stroke="#00ff41" strokeWidth="1.5"/>
            <circle cx="20" cy="22" r="6" stroke="#00ff41" strokeWidth="1.5"/>
            <circle cx="20" cy="22" r="2" fill="#00ff41"/>
            <circle cx="8" cy="14" r="2" fill="#ff0022" className="rec-dot"/>
          </svg>
        </motion.div>

        <div className="space-y-3 text-left font-mono">
          <AnimatePresence>
            {lines.map((line, i) => visibleLines.includes(i) && (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  color: i === 0 ? 'rgba(0,255,65,0.5)' : i === 4 ? '#00ff41' : '#00cc33',
                  fontSize: i === 4 ? '18px' : '14px',
                  fontFamily: '"Share Tech Mono", monospace',
                  letterSpacing: '0.05em',
                }}
              >
                <span style={{ color: 'rgba(0,255,65,0.4)', marginRight: '8px' }}>›</span>
                {line.text}
                {i === visibleLines[visibleLines.length - 1] && i < lines.length - 1 && (
                  <span className="blink" style={{ color: '#00ff41', marginLeft: '4px' }}>_</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8"
        >
          <div style={{ height: '1px', background: 'rgba(0,255,65,0.15)', position: 'relative' }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, height: '100%',
              background: 'var(--green)',
              animation: 'progressFill 6s linear forwards',
            }} />
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(0,255,65,0.3)', marginTop: '4px', fontFamily: '"Share Tech Mono", monospace', letterSpacing: '0.1em' }}>
            SYSTEM INITIALIZING...
          </div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4" style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.4)', letterSpacing: '0.1em' }}>
        SURVEILLANCE SYSTEM v2.1.4
      </div>
      <div className="absolute top-4 right-4" style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.4)', letterSpacing: '0.1em' }}>
        <span className="rec-dot" style={{ color: '#ff0022' }}>●</span> REC
      </div>
      <div className="absolute bottom-4 left-4" style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.3)' }}>
        {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
      </div>
    </motion.div>
  );
}
