'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection, { StaggerContainer, StaggerItem } from '../../src/components/AnimatedSection';
import DotCanvas from '../../src/components/DotCanvas';

const teamMembers = [
  { name: 'Sivaram', role: 'Co-Founder & Lead Developer', bio: 'Full-stack wizard with deep expertise in web architecture. Drives technical strategy and leads the core development team with precision and passion.', skills: ['React', 'Laravel', 'Node.js', 'MySQL', 'DevOps'], emoji: '👨‍💻', gradient: 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)', initial: 'SI', exp: '8+ yrs' },
  { name: 'Dhinakar', role: 'Co-Founder & Full Stack Developer', bio: 'Passionate full-stack developer crafting scalable web applications and pixel-perfect UIs. From architecture to animation — built to impress.', skills: ['React', 'Laravel', 'WordPress', 'UI/UX', 'Tailwind'], emoji: '🚀', gradient: 'linear-gradient(135deg, #00D4FF 0%, #00FF94 100%)', initial: 'DH', exp: '6+ yrs' },
  { name: 'Ashwin', role: 'Frontend Developer & UI Designer', bio: 'Creative technologist bridging design and development. Specializes in stunning interfaces, smooth animations, and exceptional user experiences.', skills: ['React', 'Figma', 'CSS', 'Animations', 'TypeScript'], emoji: '🎨', gradient: 'linear-gradient(135deg, #F953C6 0%, #6C63FF 100%)', initial: 'AS', exp: '5+ yrs' },
  { name: 'Android & Full Stack Expert', role: 'Senior Developer · 7 Years Experience', bio: 'Senior Android & full-stack expert with 7 years of industry expertise. Delivers native Android apps and robust backend systems that scale.', skills: ['Android', 'Kotlin', 'Java', 'Node.js', 'REST APIs'], emoji: '📱', gradient: 'linear-gradient(135deg, #00FF94 0%, #FFD700 100%)', initial: 'AE', exp: '7 yrs' },
  { name: 'Laravel Senior Expert', role: 'Senior Laravel Developer · 10+ Years', bio: 'Our most experienced backend engineer with 10+ years of PHP & Laravel mastery. Architected dozens of complex enterprise-grade applications.', skills: ['Laravel', 'PHP', 'MySQL', 'Redis', 'AWS'], emoji: '🛡️', gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF9F43 100%)', initial: 'LS', exp: '10+ yrs' },
];

interface Member { name: string; role: string; bio: string; skills: string[]; emoji: string; gradient: string; initial: string; exp: string; }
const TeamCard = ({ member }: { member: Member }) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ type: 'spring', stiffness: 250, damping: 20 }}
    className="glass-card"
    style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}
  >
    {/* Header */}
    <div style={{ height: 176, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: member.gradient }}>
      <span style={{ position: 'absolute', fontFamily: 'Space Grotesk,sans-serif', fontWeight: 900, fontSize: '5rem', color: 'rgba(255,255,255,0.1)', pointerEvents: 'none', letterSpacing: 8, userSelect: 'none' }}>{member.initial}</span>
      <motion.span
        style={{ fontSize: '3.5rem', position: 'relative', zIndex: 1, display: 'block', filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.3))' }}
        animate={{ y: [0,-8,0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.2, rotate: -8 }}
      >{member.emoji}</motion.span>
      <div style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 9999, fontSize: '0.68rem', fontWeight: 700, color: 'white', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>{member.exp}</div>
    </div>
    {/* Body */}
    <div style={{ padding: '24px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <h3 style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 800, fontSize: '1rem', color: 'white', marginBottom: 4, lineHeight: 1.3 }}>{member.name}</h3>
      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8B84FF', marginBottom: 14, letterSpacing: '0.3px' }}>{member.role}</p>
      <p style={{ color: '#A8B2D8', fontSize: '0.84rem', lineHeight: 1.7, marginBottom: 18, flex: 1 }}>{member.bio}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
        {member.skills.map((s, i) => (
          <span key={i} style={{ fontSize: '0.68rem', fontWeight: 600, padding: '4px 10px', borderRadius: 9999, color: '#8B84FF', background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.25)' }}>{s}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        {['GitHub','LinkedIn'].map((s, i) => (
          <motion.a key={i} href="#" whileHover={{ y: -2, scale: 1.1 }} style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700, color: '#637197', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', transition: 'color 0.3s', cursor: 'pointer' }} aria-label={s}>{s[0]}H</motion.a>
        ))}
      </div>
    </div>
  </motion.div>
);

export default function TeamPage() {
  return (
    <div className="page-wrapper">
      <div className="page-header" style={{ paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <DotCanvas />
        <div className="orb" style={{ width: 500, height: 500, top: -200, left: -100, opacity: 0.3, background: 'radial-gradient(circle, rgba(108,99,255,0.4) 0%, transparent 70%)' }} />
        <div className="orb" style={{ width: 400, height: 400, top: 0, right: -100, opacity: 0.2, background: 'radial-gradient(circle, rgba(0,212,255,0.3) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <AnimatedSection>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>👥 Our Team</div>
            <h1 className="heading-lg" style={{ marginBottom: 16 }}>Meet the <span className="gradient-text">Experts Behind</span> DSA</h1>
            <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.75 }}>
              5 passionate professionals with decades of combined experience, committed to delivering exceptional results for every client.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="section-body">
        <div className="container">
          <StaggerContainer className="team-flex" stagger={0.1}>
            {teamMembers.map((member, i) => (
              <StaggerItem key={i} className="team-card-wrap">
                <TeamCard member={member} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.3} style={{ marginTop: 64 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, padding: '40px 48px', borderRadius: 20, background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(0,212,255,0.05))', border: '1px solid rgba(108,99,255,0.25)' }}>
              <div>
                <h3 className="heading-md" style={{ marginBottom: 8 }}>Want to build with our team?</h3>
                <p style={{ color: '#637197', fontSize: '0.9rem' }}>We&apos;re always open to exciting new projects and collaborations.</p>
              </div>
              <Link href="/contact" className="btn-primary" style={{ flexShrink: 0 }}>
                <span>Start a Project</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
