'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection, { StaggerContainer, StaggerItem } from '../../src/components/AnimatedSection';
import DotCanvas from '../../src/components/DotCanvas';

const highlights = [
  { icon: '🎯', label: 'Mission',  value: 'Build scalable, high-quality digital products that drive real business growth for our clients.' },
  { icon: '👁️', label: 'Vision',   value: 'To be the most trusted technology partner for businesses across India and globally.' },
  { icon: '💡', label: 'Approach', value: 'Client-first mindset with agile delivery, full transparency, and a relentless commitment to excellence.' },
];

const pillars = [
  { num: '10+', label: 'Years Combined Experience' },
  { num: '50+', label: 'Projects Delivered' },
  { num: '100%', label: 'Client Satisfaction' },
  { num: '24/7', label: 'Support Available' },
];

const values = [
  { icon: '⚡', title: 'Speed',       desc: 'We ship fast without cutting corners.' },
  { icon: '🔒', title: 'Security',    desc: 'Security-first in every line of code.' },
  { icon: '🌟', title: 'Quality',     desc: 'Industry-grade standards, always.' },
  { icon: '🤝', title: 'Partnership', desc: 'Long-term relationships, not one-offs.' },
];

const techChips = ['Laravel','WordPress','React.js','Flutter','Android','iOS','AWS','GCP','DevOps','Figma','UI/UX','Graphic Design'];

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      {/* Header with DotCanvas */}
      <div className="page-header" style={{ paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <DotCanvas />
        <div className="orb" style={{ width: 500, height: 500, top: -200, left: -100, opacity: 0.3, background: 'radial-gradient(circle, rgba(108,99,255,0.4) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <AnimatedSection>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>🏢 About Us</div>
            <h1 className="heading-lg" style={{ marginBottom: 16 }}>Passionate About <span className="gradient-text">Digital Innovation</span></h1>
            <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 560, margin: '0 auto', lineHeight: 1.75 }}>
              A team of passionate technologists delivering world-class software solutions.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="section-body">
        <div className="container">
          {/* Two column story */}
          <div className="two-col" style={{ marginBottom: 80 }}>
            <AnimatedSection direction="left">
              <h2 className="heading-md" style={{ marginBottom: 20, fontSize: '1.6rem', lineHeight: 1.3 }}>
                Who We Are &amp; <span className="gradient-text">Why We Do It</span>
              </h2>
              <p style={{ color: '#A8B2D8', lineHeight: 1.8, marginBottom: 16, fontSize: '0.95rem' }}>
                DSA Soft Tech Solutions is a full-service software development company founded by passionate technologists.
                We specialize in custom web applications, mobile apps, cloud infrastructure, and creative design solutions.
              </p>
              <p style={{ color: '#A8B2D8', lineHeight: 1.8, marginBottom: 32, fontSize: '0.95rem' }}>
                Our lean team of 5 expert developers and designers brings decades of combined experience across
                Laravel, WordPress, Flutter, React.js, AWS and more — delivering enterprise-grade quality with startup-level agility.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {highlights.map((h, i) => (
                  <motion.div key={i} whileHover={{ x: 4 }} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '14px 18px', borderRadius: 12, background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.12)', transition: 'all 0.3s' }}>
                    <span style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: 2 }}>{h.icon}</span>
                    <div>
                      <strong style={{ display: 'block', color: 'white', fontSize: '0.88rem', fontWeight: 700, marginBottom: 4 }}>{h.label}</strong>
                      <p style={{ color: '#637197', fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>{h.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="grid-2" style={{ marginBottom: 20 }}>
                {pillars.map((p, i) => (
                  <motion.div key={i} whileHover={{ y: -4 }} className="glass-card" style={{ padding: '24px 20px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Space Grotesk,sans-serif', fontSize: '2rem', fontWeight: 900, background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 6, lineHeight: 1 }}>{p.num}</div>
                    <p style={{ fontSize: '0.75rem', color: '#637197', fontWeight: 500 }}>{p.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div whileHover={{ y: -2 }} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', marginBottom: 20 }}>
                <span style={{ fontSize: '2rem' }}>📍</span>
                <div>
                  <strong style={{ color: 'white', fontSize: '0.95rem', fontWeight: 700, display: 'block', marginBottom: 4 }}>Based in India</strong>
                  <span style={{ color: '#637197', fontSize: '0.82rem' }}>Serving clients worldwide — startups to enterprises</span>
                </div>
              </motion.div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {techChips.map((t, i) => (
                  <motion.span key={i} whileHover={{ y: -2, scale: 1.05 }} style={{ fontSize: '0.78rem', fontWeight: 600, padding: '6px 14px', borderRadius: 9999, color: '#8B84FF', background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.25)', cursor: 'default' }}>{t}</motion.span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Values */}
          <AnimatedSection style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 className="heading-md" style={{ fontSize: '1.8rem' }}>Our Core <span className="gradient-text">Values</span></h2>
          </AnimatedSection>

          <StaggerContainer className="grid-4" stagger={0.1}>
            {values.map((v, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -6 }} className="glass-card" style={{ padding: '28px 20px', textAlign: 'center' }}>
                  <motion.div animate={{ rotate: [0,5,-5,0] }} transition={{ duration: 4, delay: i*0.5, repeat: Infinity }} style={{ fontSize: '2.5rem', marginBottom: 16 }}>{v.icon}</motion.div>
                  <h3 style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, color: 'white', fontSize: '1rem', marginBottom: 8 }}>{v.title}</h3>
                  <p style={{ color: '#637197', fontSize: '0.82rem', lineHeight: 1.6 }}>{v.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.2} style={{ textAlign: 'center', marginTop: 56 }}>
            <Link href="/contact" className="btn-primary" style={{ display: 'inline-flex' }}><span>Work With Us</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></Link>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
