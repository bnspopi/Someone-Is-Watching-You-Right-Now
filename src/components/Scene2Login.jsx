import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SurveillanceBG from './SurveillanceBG';

export default function Scene2Login({ onNext, audio }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [status, setStatus] = useState('idle');
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString('en-US', { hour12: false })), 1000);
    return () => clearInterval(t);
  }, []);

  const handleLogin = async () => {
    if (!user || !pass) { setError('CREDENTIALS REQUIRED'); return; }
    if (user !== 'demo_user' || pass !== 'demo123') {
      audio?.playGlitch();
      setError('ACCESS DENIED — INVALID CREDENTIALS');
      return;
    }
    setError('');
    setStatus('verifying');
    audio?.playBeep(330);

    const msgs = ['VERIFYING CREDENTIALS...', 'CHECKING ACCESS LEVEL...', 'AUTHENTICATING USER...'];
    for (let i = 0; i < msgs.length; i++) {
      await new Promise(r => setTimeout(r, 700));
      setStatusText(msgs[i]);
      audio?.playBeep(440 + i * 100);
    }

    await new Promise(r => setTimeout(r, 600));
    setStatus('granted');
    setStatusText('ACCESS GRANTED.');
    audio?.playGranted();
    await new Promise(r => setTimeout(r, 1400));
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full flex items-center justify-center"
      style={{ background: '#000' }}
    >
      <SurveillanceBG variant="grid" opacity={0.3} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          position: 'relative', zIndex: 10, width: '100%', maxWidth: '360px',
          padding: '0 20px',
        }}
      >
        {/* Header */}
        <div style={{ borderBottom: '1px solid rgba(0,255,65,0.2)', paddingBottom: '16px', marginBottom: '24px' }}>
          <div style={{ fontFamily: '"Orbitron", monospace', fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(0,255,65,0.5)', marginBottom: '8px' }}>
            SURVEILLANCE CONTROL
          </div>
          <div style={{ fontFamily: '"Orbitron", monospace', fontSize: '20px', color: '#00ff41', letterSpacing: '0.1em' }}>
            SECURE LOGIN
          </div>
        </div>

        {/* ID */}
        <div style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '11px', color: 'rgba(0,255,65,0.4)', marginBottom: '20px', letterSpacing: '0.05em' }}>
          SESSION ID: {Math.random().toString(36).substr(2,9).toUpperCase()} | {time}
        </div>

        {/* Fields */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '11px', color: 'rgba(0,255,65,0.5)', marginBottom: '6px', letterSpacing: '0.1em' }}>
            USERNAME
          </div>
          <input
            className="surv-input"
            placeholder="enter username"
            value={user}
            onChange={e => { setUser(e.target.value); setError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            disabled={status !== 'idle'}
            autoComplete="off"
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '11px', color: 'rgba(0,255,65,0.5)', marginBottom: '6px', letterSpacing: '0.1em' }}>
            PASSWORD
          </div>
          <input
            type="password"
            className="surv-input"
            placeholder="enter password"
            value={pass}
            onChange={e => { setPass(e.target.value); setError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            disabled={status !== 'idle'}
            autoComplete="off"
          />
        </div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ color: '#ff0022', fontFamily: '"Share Tech Mono", monospace', fontSize: '12px', marginBottom: '16px', letterSpacing: '0.05em' }}
          >
            ⚠ {error}
          </motion.div>
        )}

        {/* Status */}
        {statusText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              color: status === 'granted' ? '#00ff41' : 'rgba(0,255,65,0.7)',
              fontFamily: '"Share Tech Mono", monospace', fontSize: '13px',
              marginBottom: '16px', letterSpacing: '0.05em',
            }}
          >
            › {statusText}
            {status === 'verifying' && <span className="blink">_</span>}
          </motion.div>
        )}

        {/* Login button */}
        <button
          className="btn-surv w-full"
          onClick={handleLogin}
          disabled={status !== 'idle'}
          style={{ width: '100%' }}
        >
          {status === 'idle' ? '[ LOGIN ]' : status === 'granted' ? '[ GRANTED ]' : '[ VERIFYING... ]'}
        </button>

        {/* Demo credentials */}
        <div style={{
          marginTop: '24px', padding: '12px',
          border: '1px solid rgba(0,255,65,0.1)',
          background: 'rgba(0,255,65,0.02)',
          fontFamily: '"Share Tech Mono", monospace', fontSize: '11px',
          color: 'rgba(0,255,65,0.4)', lineHeight: '1.8',
        }}>
          <div style={{ marginBottom: '4px', letterSpacing: '0.1em' }}>DEMO CREDENTIALS</div>
          <div>USERNAME: <span style={{ color: 'rgba(0,255,65,0.7)' }}>demo_user</span></div>
          <div>PASSWORD: <span style={{ color: 'rgba(0,255,65,0.7)' }}>demo123</span></div>
        </div>
      </motion.div>

      {/* Corner labels */}
      <div className="absolute top-4 left-4" style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.3)' }}>
        ENCRYPTED CHANNEL
      </div>
      <div className="absolute top-4 right-4" style={{ fontFamily: '"Share Tech Mono", monospace', fontSize: '10px', color: 'rgba(0,255,65,0.3)' }}>
        <span className="blink" style={{ color: '#ff0022' }}>●</span> LIVE
      </div>
    </motion.div>
  );
}
