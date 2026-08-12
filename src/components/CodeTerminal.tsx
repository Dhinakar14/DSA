'use client';

import { useEffect, useState } from 'react';

const lines = [
  { text: 'const dsa = new SoftTech();',   color: '#C792EA' },
  { text: 'dsa.build("web", "mobile");',    color: '#82AAFF' },
  { text: 'await dsa.deploy("AWS");',        color: '#C3E88D' },
  { text: '// 50+ projects delivered ✓',    color: '#637197' },
  { text: 'dsa.clients.satisfaction = 100%',color: '#00FF94' },
];

export default function CodeTerminal() {
  const [visible, setVisible] = useState(0);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setVisible(v => (v < lines.length ? v + 1 : 1)), 900);
    const c = setInterval(() => setCursor(v => !v), 530);
    return () => { clearInterval(t); clearInterval(c); };
  }, []);

  return (
    <div style={{
      background: 'rgba(5,7,20,0.92)',
      border: '1px solid rgba(108,99,255,0.3)',
      borderRadius: 16,
      padding: '20px 24px',
      fontFamily: 'Courier New, monospace',
      fontSize: '0.8rem',
      lineHeight: 2,
      backdropFilter: 'blur(20px)',
      boxShadow: '0 0 60px rgba(108,99,255,0.15)',
      minWidth: 340,
    }}>
      {/* Title bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 12 }}>
        {['#FF5F57','#FEBC2E','#28C840'].map((c,i) => <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
        <span style={{ marginLeft: 8, color: '#637197', fontSize: '0.72rem' }}>dsa-solutions.ts</span>
      </div>
      {lines.map((l, i) => (
        <div key={i} style={{ opacity: i < visible ? 1 : 0, transition: 'opacity 0.4s', color: l.color }}>
          <span style={{ color: '#3D5166', marginRight: 12, userSelect: 'none' }}>{String(i+1).padStart(2,'0')}</span>
          {l.text}
          {i === visible - 1 && <span style={{ opacity: cursor ? 1 : 0, color: '#6C63FF' }}>|</span>}
        </div>
      ))}
    </div>
  );
}
