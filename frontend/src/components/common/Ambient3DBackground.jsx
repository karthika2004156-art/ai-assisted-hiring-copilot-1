import { useEffect, useRef } from 'react';

const Ambient3DBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Surge Global minimal architectural palette: crimson red + carbon charcoal + hairline gray
    const palette = ['#E91D27', '#171717', '#A2A2A2'];
    const particles = Array.from({ length: 28 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1.1 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 1.8 + 0.9,
      color: palette[idx % palette.length],
      alpha: idx % 3 === 0 ? 0.22 : 0.12
    }));

    const shapes = Array.from({ length: 5 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 26 + Math.random() * 34,
      sides: idx % 2 === 0 ? 4 : 6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.004,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      color: idx % 2 === 0 ? '#E91D27' : '#C6C6C6'
    }));

    const drawPolygon = (x, y, radius, sides, rotation, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        const px = Math.cos(a) * radius;
        const py = Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.09;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of shapes) {
        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.spin;
        if (s.x < -80) s.x = width + 80;
        if (s.x > width + 80) s.x = -80;
        if (s.y < -80) s.y = height + 80;
        if (s.y > height + 80) s.y = -80;
        drawPolygon(s.x, s.y, s.r, s.sides, s.angle, s.color);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.z, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#E91D27';
            ctx.globalAlpha = (1 - dist / 135) * 0.07;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute -left-24 top-1/4 h-80 w-80 animate-float-slow rounded-full bg-[#E91D27]/[0.05] blur-[120px]" />
      <div className="absolute -right-24 bottom-1/4 h-96 w-96 animate-float-reverse rounded-full bg-[#171717]/[0.04] blur-[130px]" />
    </div>
  );
};

export default Ambient3DBackground;
