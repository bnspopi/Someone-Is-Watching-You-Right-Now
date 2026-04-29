import { useEffect, useRef } from 'react';

// Animated surveillance camera feed background using canvas
export default function SurveillanceBG({ variant = 'grid', opacity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#030a05';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = 'rgba(0,255,65,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Moving dots
      for (let i = 0; i < 20; i++) {
        const x = (Math.sin(t * 0.5 + i * 1.3) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(t * 0.3 + i * 0.7) * 0.5 + 0.5) * canvas.height;
        ctx.fillStyle = 'rgba(0,255,65,0.3)';
        ctx.beginPath(); ctx.arc(x, y, 1.5, 0, Math.PI * 2); ctx.fill();
      }

      // Sweep line
      const sweepX = ((t * 80) % canvas.width);
      const grad = ctx.createLinearGradient(sweepX - 100, 0, sweepX, 0);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, 'rgba(0,255,65,0.04)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const drawCamFeed = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#020806';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Noise texture
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 8;
        data[i] = v;     // R
        data[i+1] = v * 1.5; // G - slightly green tinted
        data[i+2] = v;   // B
        data[i+3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);

      // Grid overlay
      ctx.strokeStyle = 'rgba(0,255,65,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Horizontal static bars
      if (Math.random() < 0.1) {
        const barY = Math.random() * canvas.height;
        ctx.fillStyle = 'rgba(0,255,65,0.06)';
        ctx.fillRect(0, barY, canvas.width, 2 + Math.random() * 4);
      }
    };

    const drawRadar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#020a04';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const maxR = Math.min(canvas.width, canvas.height) * 0.45;

      // Circles
      for (let r = maxR / 4; r <= maxR; r += maxR / 4) {
        ctx.strokeStyle = 'rgba(0,255,65,0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Cross lines
      ctx.strokeStyle = 'rgba(0,255,65,0.08)';
      ctx.beginPath(); ctx.moveTo(cx, cy - maxR); ctx.lineTo(cx, cy + maxR); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - maxR, cy); ctx.lineTo(cx + maxR, cy); ctx.stroke();

      // Sweep
      const sweepAngle = t * 1.5;
      const grad = ctx.createConicalGradient ? null : null;
      for (let i = 0; i < 40; i++) {
        const a = sweepAngle - i * 0.05;
        const alpha = (40 - i) / 40 * 0.15;
        ctx.strokeStyle = `rgba(0,255,65,${alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
        ctx.stroke();
      }

      // Blips
      const blipCount = 5;
      for (let i = 0; i < blipCount; i++) {
        const angle = (i * 1.3 + t * 0.1) % (Math.PI * 2);
        const dist = (0.3 + (i * 0.15) % 0.6) * maxR;
        const bx = cx + Math.cos(angle) * dist;
        const by = cy + Math.sin(angle) * dist;
        const blipAge = (sweepAngle - angle + Math.PI * 2) % (Math.PI * 2);
        const blipAlpha = Math.max(0, 1 - blipAge / (Math.PI * 2)) * 0.8;
        ctx.fillStyle = `rgba(0,255,65,${blipAlpha})`;
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Center dot
      ctx.fillStyle = 'rgba(0,255,65,0.6)';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    };

    const draw4CamGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#010301';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const hw = canvas.width / 2;
      const hh = canvas.height / 2;
      const cams = [
        { x: 0, y: 0, label: 'CAM-01' },
        { x: hw, y: 0, label: 'CAM-02' },
        { x: 0, y: hh, label: 'CAM-03' },
        { x: hw, y: hh, label: 'CAM-04' },
      ];

      cams.forEach((cam, idx) => {
        // Background with noise
        const imgData = ctx.createImageData(hw - 2, hh - 2);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const noise = Math.random() * 6;
          d[i] = noise; d[i+1] = noise * 1.8; d[i+2] = noise; d[i+3] = 255;
        }
        ctx.putImageData(imgData, cam.x + 1, cam.y + 1);

        // Grid lines in each cam
        ctx.strokeStyle = 'rgba(0,255,65,0.05)';
        for (let gx = cam.x; gx < cam.x + hw; gx += 30) {
          ctx.beginPath(); ctx.moveTo(gx, cam.y); ctx.lineTo(gx, cam.y + hh); ctx.stroke();
        }

        // Border
        ctx.strokeStyle = 'rgba(0,255,65,0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(cam.x + 1, cam.y + 1, hw - 2, hh - 2);

        // Label
        ctx.fillStyle = 'rgba(0,255,65,0.7)';
        ctx.font = '11px "Share Tech Mono", monospace';
        ctx.fillText(cam.label, cam.x + 8, cam.y + 18);

        // Time
        const time = new Date().toLocaleTimeString('en-US', { hour12: false });
        ctx.fillStyle = 'rgba(0,255,65,0.5)';
        ctx.font = '10px "Share Tech Mono", monospace';
        ctx.fillText(time, cam.x + 8, cam.y + hh - 10);

        // Moving target in each cam
        const tx = cam.x + hw/2 + Math.sin(t * 0.7 + idx * 1.5) * (hw * 0.25);
        const ty = cam.y + hh/2 + Math.cos(t * 0.5 + idx * 1.1) * (hh * 0.25);
        
        // Target brackets
        const bs = 20;
        ctx.strokeStyle = 'rgba(0,255,65,0.6)';
        ctx.lineWidth = 1.5;
        // TL
        ctx.beginPath(); ctx.moveTo(tx - bs, ty - bs); ctx.lineTo(tx - bs + 8, ty - bs); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx - bs, ty - bs); ctx.lineTo(tx - bs, ty - bs + 8); ctx.stroke();
        // TR
        ctx.beginPath(); ctx.moveTo(tx + bs, ty - bs); ctx.lineTo(tx + bs - 8, ty - bs); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx + bs, ty - bs); ctx.lineTo(tx + bs, ty - bs + 8); ctx.stroke();
        // BL
        ctx.beginPath(); ctx.moveTo(tx - bs, ty + bs); ctx.lineTo(tx - bs + 8, ty + bs); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx - bs, ty + bs); ctx.lineTo(tx - bs, ty + bs - 8); ctx.stroke();
        // BR
        ctx.beginPath(); ctx.moveTo(tx + bs, ty + bs); ctx.lineTo(tx + bs - 8, ty + bs); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx + bs, ty + bs); ctx.lineTo(tx + bs, ty + bs - 8); ctx.stroke();
        
        // Center dot
        ctx.fillStyle = 'rgba(0,255,65,0.8)';
        ctx.beginPath(); ctx.arc(tx, ty, 2, 0, Math.PI * 2); ctx.fill();
      });

      // Divider lines
      ctx.strokeStyle = 'rgba(0,255,65,0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(hw, 0); ctx.lineTo(hw, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, hh); ctx.lineTo(canvas.width, hh); ctx.stroke();
    };

    const draws = { grid: drawGrid, camfeed: drawCamFeed, radar: drawRadar, quad: draw4CamGrid };
    const drawFn = draws[variant] || drawGrid;

    const loop = () => {
      t += 0.016;
      drawFn();
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        opacity,
      }}
    />
  );
}
