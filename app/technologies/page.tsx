'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedSection from '../../src/components/AnimatedSection';
import DotCanvas from '../../src/components/DotCanvas';

const techCategories = [
  { id: 'frontend', name: 'Frontend',       emoji: '⚛️', color: '#61DAFB', techs: [{ name:'React.js',icon:'⚛️',level:95 },{ name:'Next.js',icon:'▲',level:88 },{ name:'HTML5/CSS3',icon:'🎨',level:98 },{ name:'JavaScript',icon:'🟡',level:95 }] },
  { id: 'backend',  name: 'Backend',        emoji: '🛡️', color: '#FF6B6B', techs: [{ name:'Laravel',icon:'🛡️',level:98 },{ name:'PHP',icon:'🐘',level:96 },{ name:'Node.js',icon:'💚',level:82 },{ name:'MySQL',icon:'🗄️',level:92 }] },
  { id: 'cms',      name: 'CMS',            emoji: '🌐', color: '#6C63FF', techs: [{ name:'WordPress',icon:'🌐',level:97 },{ name:'WooCommerce',icon:'🛒',level:93 },{ name:'WP VIP',icon:'⚡',level:85 },{ name:'Elementor',icon:'🔧',level:90 }] },
  { id: 'mobile',   name: 'Mobile',         emoji: '📱', color: '#00FF94', techs: [{ name:'Flutter',icon:'📱',level:92 },{ name:'Android',icon:'🤖',level:95 },{ name:'iOS Swift',icon:'🍎',level:86 },{ name:'Dart',icon:'🎯',level:90 }] },
  { id: 'cloud',    name: 'Cloud & DevOps', emoji: '☁️', color: '#FF9F43', techs: [{ name:'AWS',icon:'☁️',level:88 },{ name:'GCP',icon:'🌥️',level:82 },{ name:'Docker',icon:'🐋',level:87 },{ name:'CI/CD',icon:'🔄',level:82 }] },
  { id: 'design',   name: 'Design',         emoji: '🎨', color: '#F953C6', techs: [{ name:'Figma',icon:'🎭',level:93 },{ name:'Graphic Design',icon:'🖌️',level:88 },{ name:'UI/UX',icon:'✨',level:92 },{ name:'Branding',icon:'💎',level:87 }] },
];

interface Tech { name: string; icon: string; level: number; }
const SkillBar = ({ tech, color }: { tech: Tech; color: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.5 });
  return (
    <div ref={ref} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px' }}>
      <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{tech.icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>{tech.name}</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#637197' }}>{tech.level}%</span>
        </div>
        <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
          <motion.div
            style={{ height: '100%', borderRadius: 3, background: color, boxShadow: `0 0 8px ${color}80` }}
            initial={{ width: 0 }}
            animate={{ width: inView ? `${tech.level}%` : 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22,1,0.36,1] }}
          />
        </div>
      </div>
    </div>
  );
};

export default function TechnologiesPage() {
  const [active, setActive] = useState('frontend');
  const cat = techCategories.find(c => c.id === active)!;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header" style={{ paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <DotCanvas />
        <div className="orb" style={{ width: 500, height: 500, top: -200, right: -100, opacity: 0.25, background: 'radial-gradient(circle, rgba(0,212,255,0.4) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <AnimatedSection>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>💻 Tech Stack</div>
            <h1 className="heading-lg" style={{ marginBottom: 16 }}>Powered by the <span className="gradient-text">Best Technologies</span></h1>
            <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.75 }}>
              We master the full spectrum of modern technologies to build solutions that are fast, scalable, and future-proof.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="section-body">
        <div className="container">
          {/* Tabs */}
          <AnimatedSection style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 48 }}>
            {techCategories.map(c => (
              <motion.button
                key={c.id}
                onClick={() => setActive(c.id)}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '10px 20px', borderRadius: 9999, fontSize: '0.87rem', fontWeight: 600,
                  cursor: 'pointer', border: `1px solid ${active === c.id ? c.color : 'rgba(255,255,255,0.08)'}`,
                  background: active === c.id ? `${c.color}18` : 'rgba(255,255,255,0.04)',
                  color: active === c.id ? c.color : '#637197',
                  boxShadow: active === c.id ? `0 0 20px ${c.color}25` : 'none',
                  transition: 'all 0.3s', fontFamily: 'Inter,sans-serif',
                }}
              >
                <span>{c.emoji}</span><span>{c.name}</span>
              </motion.button>
            ))}
          </AnimatedSection>

          {/* Panel */}
          <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ maxWidth: 800, margin: '0 auto 64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2 style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, fontSize: '1.2rem', color: cat.color }}>{cat.emoji} {cat.name}</h2>
              <span style={{ fontSize: '0.78rem', color: '#637197', padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>{cat.techs.length} Technologies</span>
            </div>
            <div className="grid-2">
              {cat.techs.map((tech, i) => <SkillBar key={`${active}-${i}`} tech={tech} color={cat.color} />)}
            </div>
          </motion.div>

          {/* Overview grid */}
          <AnimatedSection delay={0.2} style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 className="heading-md" style={{ fontSize: '1.8rem' }}>Full <span className="gradient-text">Tech Ecosystem</span></h2>
          </AnimatedSection>

          <div className="grid-6">
            {techCategories.map((c, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(c.id)}
                whileHover={{ y: -6, scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="glass-card"
                style={{ padding: '20px 16px', textAlign: 'center', cursor: 'pointer', border: active === c.id ? `1px solid ${c.color}` : undefined, background: active === c.id ? `${c.color}10` : undefined, fontFamily: 'Inter,sans-serif' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{c.emoji}</div>
                <p style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, color: 'white', fontSize: '0.85rem', marginBottom: 4 }}>{c.name}</p>
                <p style={{ fontSize: '0.7rem', color: '#637197' }}>{c.techs.length} techs</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
