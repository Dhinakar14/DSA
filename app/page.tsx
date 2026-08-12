'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection, { StaggerContainer, StaggerItem } from '../src/components/AnimatedSection';
import DotCanvas from '../src/components/DotCanvas';
import CodeTerminal from '../src/components/CodeTerminal';
import AiFintechSection from '../src/components/AiFintechSection';
import IndustrySolutions from '../src/components/IndustrySolutions';
import SecurityCompliance from '../src/components/SecurityCompliance';

const floatingBadges = [
  { label: 'Laravel',    icon: '🛡️', style: { left: '6%',  top: '22%' }, delay: 0   },
  { label: 'React',      icon: '⚛️', style: { right: '7%', top: '18%' }, delay: 1   },
  { label: 'Flutter',    icon: '📱', style: { left: '4%',  top: '65%' }, delay: 2   },
  { label: 'AWS',        icon: '☁️', style: { right: '6%', top: '62%' }, delay: 0.5 },
  { label: 'WordPress',  icon: '🌐', style: { left: '48%', top: '7%'  }, delay: 1.5 },
  { label: 'DevOps',     icon: '🔧', style: { right:'10%', bottom:'18%'}, delay: 2.5 },
];

const featuredServices = [
  { icon: '🛡️', title: 'Laravel Development',       color: '#FF6B6B', desc: 'Scalable PHP apps, REST APIs, admin panels & SaaS.' },
  { icon: '🌐', title: 'WordPress & WP VIP',          color: '#6C63FF', desc: 'Custom themes, plugins & enterprise CMS solutions.' },
  { icon: '📱', title: 'Mobile Apps',                 color: '#00FF94', desc: 'Flutter, Android & iOS native mobile applications.' },
  { icon: '☁️', title: 'Cloud & DevOps',              color: '#FF9F43', desc: 'AWS, GCP, Docker, Kubernetes & CI/CD pipelines.' },
  { icon: '⚛️', title: 'React.js Development',        color: '#61DAFB', desc: 'SPAs, dashboards & high-performance web applications.' },
  { icon: '🎨', title: 'UI/UX & Graphic Design',      color: '#F953C6', desc: 'Figma designs, branding & pixel-perfect interfaces.' },
];

const devProcessSteps = [
  { step: '01', title: 'Architecture & Design', desc: 'System modeling, API specs, database schemas, and Figma UI/UX designs.', icon: '📐', color: '#6C63FF' },
  { step: '02', title: 'Agile Development', desc: 'Sprint-based coding with clean code standards, unit tests, and CI/CD pipelines.', icon: '⚡', color: '#00D4FF' },
  { step: '03', title: 'Cloud Deployment', desc: 'Containerized deployment on AWS/GCP with auto-scaling & 99.99% uptime.', icon: '☁️', color: '#00FF94' },
  { step: '04', title: '24/7 Monitoring', desc: 'Real-time performance tracking, security audit, and proactive maintenance.', icon: '🛡️', color: '#FF9F43' },
];

function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

export default function Home() {
  const count1 = useCounter(50);
  const count2 = useCounter(100);
  const count3 = useCounter(5);

  return (
    <div>
      {/* ── HERO WITH DOT CANVAS & DEVELOPER ANIMATIONS ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 90, paddingBottom: 80 }}>
        {/* Interactive Dot Matrix Canvas Background */}
        <DotCanvas />

        {/* Glowing Orbs */}
        <div className="orb" style={{ width: 600, height: 600, top: -200, left: -200, opacity: 0.5, background: 'radial-gradient(circle, rgba(108,99,255,0.4) 0%, transparent 70%)' }} />
        <div className="orb" style={{ width: 500, height: 500, top: '50%', right: -150, opacity: 0.3, background: 'radial-gradient(circle, rgba(0,212,255,0.3) 0%, transparent 70%)' }} />
        <div className="orb" style={{ width: 400, height: 400, bottom: -100, left: '40%', opacity: 0.2, background: 'radial-gradient(circle, rgba(0,255,148,0.3) 0%, transparent 70%)' }} />
        <div className="bg-grid" />

        {/* Floating tech badges */}
        {floatingBadges.map((b, i) => (
          <motion.div
            key={i}
            className="animate-float-sm"
            style={{
              position: 'absolute', ...b.style,
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 9999,
              background: 'rgba(13,17,39,0.85)', border: '1px solid rgba(108,99,255,0.25)',
              backdropFilter: 'blur(12px)', fontSize: '0.78rem', fontWeight: 600,
              color: '#A8B2D8', pointerEvents: 'none', whiteSpace: 'nowrap',
              animationDelay: `${b.delay}s`,
              zIndex: 3,
            }}
          >
            <span>{b.icon}</span><span>{b.label}</span>
          </motion.div>
        ))}

        <div className="container" style={{ position: 'relative', zIndex: 5, width: '100%' }}>
          <div className="two-col">
            {/* Left Column Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="section-tag"
                style={{ display: 'inline-flex', marginBottom: 28 }}
              >
                <motion.span
                  style={{ width: 8, height: 8, borderRadius: '50%', background: '#00FF94', display: 'inline-block' }}
                  animate={{ boxShadow: ['0 0 6px #00FF94','0 0 18px #00FF94','0 0 6px #00FF94'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Full-Service Engineering &amp; IT Solutions
              </motion.div>

              <motion.h1
                className="heading-xl"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.22,1,0.36,1] }}
                style={{ marginBottom: 24 }}
              >
                Engineered For<br />
                <span className="gradient-text">Developers &amp; Enterprise</span><br />
                That <span style={{ color: '#00FF94' }}>Scale</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                style={{ color: '#A8B2D8', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 500, marginBottom: 40 }}
              >
                DSA Soft Tech Solutions builds high-performance web applications, mobile apps,
                cloud infrastructure &amp; interactive digital experiences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}
              >
                <Link href="/services" className="btn-primary">
                  <span>Explore Services</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
                <Link href="/contact" className="btn-outline">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>Talk to Us</span>
                </Link>
              </motion.div>

              {/* Counter Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  background: 'rgba(13,17,39,0.7)', border: '1px solid rgba(108,99,255,0.2)',
                  borderRadius: 16, padding: '16px 24px', gap: 0,
                  backdropFilter: 'blur(12px)',
                }}
              >
                {[
                  { num: count1, suffix: '+', label: 'Projects Delivered' },
                  { num: count2, suffix: '%', label: 'Client Satisfaction' },
                  { num: count3, suffix: '', label: 'Senior Engineers' },
                ].map((s, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.1)', margin: '0 20px' }} />}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 4px' }}>
                      <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.8rem', fontWeight: 900, lineHeight: 1, background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        {s.num}{s.suffix}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: '#637197', fontWeight: 500 }}>{s.label}</span>
                    </div>
                  </React.Fragment>
                ))}
              </motion.div>
            </div>

            {/* Right Column — Interactive Live Developer Terminal */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CodeTerminal />
              
              <motion.div
                className="glass-card animate-float-d1"
                style={{ position: 'absolute', top: -20, right: -24, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', minWidth: 170, zIndex: 10 }}
              >
                <span style={{ fontSize: '1.5rem' }}>💻</span>
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white' }}>Clean Code</p>
                  <p style={{ fontSize: '0.7rem', color: '#637197' }}>TypeScript &amp; React 19</p>
                </div>
              </motion.div>

              <motion.div
                className="glass-card animate-float-d2"
                style={{ position: 'absolute', bottom: -16, left: -24, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', minWidth: 170, zIndex: 10 }}
              >
                <span style={{ fontSize: '1.5rem' }}>⚡</span>
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#00FF94' }}>Live CI/CD</p>
                  <p style={{ fontSize: '0.7rem', color: '#637197' }}>Automated Cloud Deploy</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          onClick={() => document.getElementById('ai-fintech')?.scrollIntoView({ behavior: 'smooth' })}
          style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', opacity: 0.5, transition: 'opacity 0.3s', zIndex: 10 }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
        >
          <div style={{ width: 24, height: 38, border: '2px solid #637197', borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6 }}>
            <div className="animate-scroll-dot" style={{ width: 4, height: 8, background: '#8B84FF', borderRadius: 2 }} />
          </div>
          <span style={{ fontSize: '0.65rem', color: '#637197', letterSpacing: 2, textTransform: 'uppercase' }}>Scroll</span>
        </div>
      </section>

      {/* ── NEW ATTRACTIVE SECTION 1: AI & FINTECH ENTERPRISE SOLUTIONS ── */}
      <div id="ai-fintech">
        <AiFintechSection />
      </div>

      {/* ── NEW ATTRACTIVE SECTION 2: TAILORED INDUSTRY SOLUTIONS ── */}
      <IndustrySolutions />

      {/* ── NEW ATTRACTIVE SECTION 3: ENTERPRISE SECURITY & RELIABILITY ── */}
      <SecurityCompliance />

      {/* ── DEVELOPER ANIMATION WORKFLOW SECTION ── */}
      <section id="developer-process" style={{ padding: '96px 0', position: 'relative', background: '#050714', borderTop: '1px solid rgba(108,99,255,0.1)' }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>⚙️ Engineering Workflow</div>
            <h2 className="heading-lg" style={{ marginBottom: 16 }}>
              How We <span className="gradient-text">Architect &amp; Ship Code</span>
            </h2>
            <p style={{ color: '#A8B2D8', maxWidth: 580, margin: '0 auto', fontSize: '1rem', lineHeight: 1.75 }}>
              From initial system design to continuous integration and cloud deployment.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid-4" stagger={0.1}>
            {devProcessSteps.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glass-card"
                  style={{ padding: '32px 24px', position: 'relative', overflow: 'hidden', height: '100%' }}
                >
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: 'Space Grotesk, sans-serif', color: `${p.color}30`, position: 'absolute', top: 16, right: 20 }}>
                    {p.step}
                  </div>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: `${p.color}15`, border: `1px solid ${p.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 20 }}>
                    {p.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: '#A8B2D8', lineHeight: 1.7 }}>{p.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── FEATURED SERVICES ── */}
      <section id="services-home" style={{ padding: '96px 0', position: 'relative', background: 'linear-gradient(180deg, #050714 0%, #0A0E21 100%)' }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>⚡ Our Services</div>
            <h2 className="heading-lg" style={{ marginBottom: 16 }}>
              Everything You Need to <span className="gradient-text">Succeed Online</span>
            </h2>
            <p style={{ color: '#A8B2D8', maxWidth: 560, margin: '0 auto', fontSize: '1rem', lineHeight: 1.75 }}>
              From web development to mobile apps and cloud — we deliver end-to-end solutions.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid-3" stagger={0.08}>
            {featuredServices.map((s, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glass-card"
                  style={{ padding: '28px 24px', position: 'relative', overflow: 'hidden', cursor: 'pointer', height: '100%' }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: 18, border: `1px solid ${s.color}30` }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.87rem', color: '#A8B2D8', lineHeight: 1.7 }}>{s.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.3} style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/services" className="btn-outline" style={{ display: 'inline-flex' }}>
              <span>View All Services</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <AnimatedSection>
            <div style={{
              position: 'relative', borderRadius: 28, padding: '64px 48px', textAlign: 'center', overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(0,212,255,0.06))',
              border: '1px solid rgba(108,99,255,0.3)',
            }}>
              <div className="orb" style={{ top: -80, right: -80, width: 300, height: 300, background: 'radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <motion.div animate={{ scale: [1,1.06,1] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: '3.5rem', marginBottom: 20 }}>🚀</motion.div>
                <h2 className="heading-lg" style={{ marginBottom: 16 }}>
                  Ready to Start Your <span className="gradient-text">Next Project?</span>
                </h2>
                <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.75 }}>
                  Talk to our lead developers today. We&apos;ll provide a free estimate and architecture consultation.
                </p>
                <Link href="/contact" className="btn-primary" style={{ display: 'inline-flex', fontSize: '1rem', padding: '16px 36px' }}>
                  <span>Get Free Proposal</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
