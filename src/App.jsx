import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import AudioManager from './components/AudioManager';
import CursorGlow from './components/CursorGlow';
import Scene1Hook from './components/Scene1Hook';
import Scene2Login from './components/Scene2Login';
import Scene3Monitoring from './components/Scene3Monitoring';
import Scene4Personalization from './components/Scene4Personalization';
import Scene5Escalation from './components/Scene5Escalation';
import Scene6ControlBreak from './components/Scene6ControlBreak';
import Scene7Reveal from './components/Scene7Reveal';
import Scene8Ending from './components/Scene8Ending';

const SCENES = [
  'hook', 'login', 'monitoring', 'personalization',
  'escalation', 'control', 'reveal', 'ending',
];

export default function App() {
  const [scene, setScene] = useState('hook');
  const [muted, setMuted] = useState(false);
  const [key, setKey] = useState(0);
  const audioRef = useRef(null);

  const next = () => {
    const idx = SCENES.indexOf(scene);
    if (idx < SCENES.length - 1) setScene(SCENES[idx + 1]);
  };

  const restart = () => {
    setKey(k => k + 1);
    setScene('hook');
  };

  const toggleMute = () => setMuted(m => !m);

  const sceneProps = { onNext: next, audio: audioRef.current };

  return (
    <div
      className="scanlines grain vignette"
      style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#000' }}
    >
      <AudioManager ref={audioRef} muted={muted} />
      <CursorGlow />

      {/* Mute button */}
      <button
        onClick={toggleMute}
        style={{
          position: 'fixed', top: '16px', right: '16px', zIndex: 9990,
          background: 'rgba(0,0,0,0.85)', border: '1px solid rgba(0,255,65,0.3)',
          color: muted ? 'rgba(255,0,34,0.7)' : 'rgba(0,255,65,0.6)',
          padding: '7px 12px', fontFamily: '"Share Tech Mono", monospace',
          fontSize: '11px', cursor: 'none', letterSpacing: '0.1em',
          transition: 'all 0.2s',
        }}
        className="btn-surv"
      >
        {muted ? '🔇 MUTED' : '🔊 SFX ON'}
      </button>

      <AnimatePresence mode="wait">
        {scene === 'hook' && <Scene1Hook key={`hook-${key}`} {...sceneProps} />}
        {scene === 'login' && <Scene2Login key={`login-${key}`} {...sceneProps} />}
        {scene === 'monitoring' && <Scene3Monitoring key={`monitoring-${key}`} {...sceneProps} />}
        {scene === 'personalization' && <Scene4Personalization key={`personalization-${key}`} {...sceneProps} />}
        {scene === 'escalation' && <Scene5Escalation key={`escalation-${key}`} {...sceneProps} />}
        {scene === 'control' && <Scene6ControlBreak key={`control-${key}`} {...sceneProps} />}
        {scene === 'reveal' && <Scene7Reveal key={`reveal-${key}`} {...sceneProps} />}
        {scene === 'ending' && <Scene8Ending key={`ending-${key}`} onRestart={restart} />}
      </AnimatePresence>
    </div>
  );
}
