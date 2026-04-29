import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SurveillanceBG from './SurveillanceBG';

export default function Scene3Monitoring({ onNext, audio }) {
  const [phase, setPhase] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));
  const [signal, setSignal] = useState(98);
  const [subjectText, setSubjectText] = useState('');

  const fullText = 'Subject located.';

  useEffect(() => {
    audio?.playBeep(220);
    const tClock = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
      setSignal(95 + Math.floor(Math.random() * 5));
    }, 1000);

    // Type subject text
    let i = 0;
    const typeTimer = setInterval(() => {
      if (i < fullText.length) {
        setSubjectText(fullText.slice(0, ++i));
      } else clearInterval(typeTimer);
    }, 60);

    const p1 = setTimeout(() => setPhase(1), 800);
    const p2 = setTimeout(() => setPhase(2), 1800);
    const next = setTimeout(() => onNext(), 6000);

    return () => { clearInterval(tClock); clearInterval(typeTimer); clearTimeout(p1); clearTimeout(p2); clearTimeout(next); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full screen-flicker"
      style={{ background: '#010503' }}
    >
      {/* 4-camera quad feed background */}
      <SurveillanceBG variant="quad" opacity={0.85} />

      {/* Overlay UI */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        {/* Top bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          padding: '10px 16px',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: '"Share Tech Mono", monospace', fontSize: '11px',
        }}>
          <div style={{ color: 'rgba(0,255,65,0.8)', letterSpacing: '0.15em' }}>
            SURVEILLANCE ACTIVE — NODE 4
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ color: '#ff0022' }}>
              <span className="rec-dot">●</span> REC
            </div>
            <div style={{ color: 'rgba(0,255,65,0.7)' }}>
              SIGNAL: {signal}%
            </div>
            <div style={{ color: 'rgba(0,255,65,0.7)' }}>
              {time}
            </div>
          </div>
        </div>

        {/* Center tracking overlay */}
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '200px', height: '160px',
              border: '1px solid rgba(0,255,65,0.5)',
              pointerEvents: 'none',
            }}
            className="tracking-box"
          >
            <div className="corner-tl" />
            <div className="corner-tr" />
            <div className="corner-bl" />
            <div className="corner-br" />
            {/* Crosshair center */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '20px', height: '20px' }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(0,255,65,0.6)' }} />
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(0,255,65,0.6)' }} />
            </div>
            {/* Labels */}
            <div style={{ position: 'absolute', top: '-20px', left: 0, fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.7)', letterSpacing: '0.08em' }}>
              TRACKING
            </div>
            <div style={{ position: 'absolute', bottom: '-20px', right: 0, fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.6)' }}>
              ID: {Math.random().toString(36).substr(2,6).toUpperCase()}
            </div>
          </motion.div>
        )}

        {/* Subject located text */}
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              position: 'absolute', bottom: '80px', left: '50%', transform: 'translateX(-50%)',
              textAlign: 'center',
            }}
          >
            <div style={{
              fontFamily: '"Orbitron", monospace', fontSize: '22px',
              color: '#00ff41', letterSpacing: '0.2em',
              textShadow: '0 0 20px rgba(0,255,65,0.5)',
            }}>
              {subjectText}
              <span className="blink">_</span>
            </div>
          </motion.div>
        )}

        {/* Bottom bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '10px 16px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          display: 'flex', justifyContent: 'space-between',
          fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.5)',
        }}>
          <div>LAT: 22.5651° N | LON: 86.1474° E</div>
          <div>ENCRYPTION: AES-256</div>
          <div>FEEDS: 4/4 ONLINE</div>
        </div>
      </div>
    </motion.div>
  );
}
