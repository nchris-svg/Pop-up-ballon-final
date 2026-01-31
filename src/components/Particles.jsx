import { useEffect, useState } from 'react';
import './Particles.css';

const COLORS = ['#f87171', '#60a5fa', '#4ade80', '#fde047', '#c084fc', '#fb923c'];

const Particles = ({ x, y, onComplete }) => {
  const [particles] = useState(() =>
    Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const distance = 50 + Math.random() * 50;
      return {
        id: i,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance
      };
    })
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="particles-container" style={{ left: x, top: y }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            backgroundColor: p.color,
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
