'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection, { StaggerContainer, StaggerItem } from '../../src/components/AnimatedSection';
import DotCanvas from '../../src/components/DotCanvas';

const categories = [
  { id: 'all', label: 'All Services' },
  { id: 'web', label: 'Web & CMS' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'design', label: 'Design & Support' },
];

const servicesData = [
  { cat: 'web', icon: '🛡️', title: 'Laravel Development',          color: '#FF6B6B', desc: 'Robust, scalable web applications built with Laravel. REST APIs, admin panels, e-commerce & SaaS platforms.', tags: ['PHP','REST API','MySQL','MVC','Queue'] },
  { cat: 'web', icon: '🌐', title: 'WordPress Development',         color: '#6C63FF', desc: 'Custom WordPress themes, plugins & full website development. WooCommerce stores, membership & portals.', tags: ['WooCommerce','ACF','Custom Themes','Plugins','SEO'] },
  { cat: 'web', icon: '⚡', title: 'WordPress VIP',                 color: '#00D4FF', desc: 'Enterprise-grade WordPress VIP for high-traffic media companies and global brands requiring maximum reliability.', tags: ['Enterprise','CDN','High Traffic','VIP'] },
  { cat: 'cloud', icon: '☁️', title: 'Cloud & DevOps',                color: '#FF9F43', desc: 'Full cloud infrastructure on AWS & GCP. CI/CD pipelines, Docker, Kubernetes, monitoring & automation.', tags: ['AWS','GCP','Docker','Kubernetes','CI/CD'] },
  { cat: 'mobile', icon: '🤖', title: 'Android App Development',       color: '#3DDC84', desc: 'Native Android apps with Kotlin/Java. Material Design, Jetpack Compose & Play Store deployment.', tags: ['Android','Kotlin','Java','Jetpack','Material UI'] },
  { cat: 'mobile', icon: '🍎', title: 'iOS App Development',           color: '#007AFF', desc: 'Native iOS apps with Swift & SwiftUI. Beautiful interfaces, App Store optimization & Apple ecosystem integration.', tags: ['Swift','SwiftUI','Xcode','App Store'] },
  { cat: 'mobile', icon: '📱', title: 'Flutter Development',           color: '#54C5F8', desc: 'Cross-platform mobile apps with a single Flutter codebase. Native performance on Android & iOS.', tags: ['Flutter','Dart','Firebase','BLoC','Cross-platform'] },
  { cat: 'web', icon: '⚛️', title: 'React.js Development',          color: '#61DAFB', desc: 'Dynamic, high-performance web apps with React.js. SPAs, dashboards, real-time apps & complex UIs.', tags: ['React','Next.js','TypeScript','Redux','GraphQL'] },
  { cat: 'design', icon: '🎨', title: 'UI/UX Design',                  color: '#F953C6', desc: 'User-centered design that converts. Wireframing, prototyping, design systems & pixel-perfect Figma interfaces.', tags: ['Figma','Prototyping','Design System','User Research'] },
  { cat: 'design', icon: '🖌️', title: 'Graphic Design',                color: '#FFD700', desc: 'Brand identity, logos, marketing materials, social media graphics & print designs that stand out.', tags: ['Branding','Logo','Print','Social Media'] },
  { cat: 'design', icon: '🔧', title: 'Site Maintenance & Support',    color: '#A29BFE', desc: 'Yearly maintenance with 24/7 monitoring, security updates, performance optimization & priority support.', tags: ['24/7 Support','Security','Updates','Performance'] },
];

export default function ServicesPage() {
  const [activeCat, setActiveCat] = useState('all');

  const filtered = activeCat === 'all' ? servicesData : servicesData.filter(s => s.cat === activeCat);

  return (
    <div className="page-wrapper">
      {/* Header with DotCanvas */}
      <div className="page-header" style={{ paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
        <DotCanvas />
        <div className="orb" style={{ width: 500, height: 500, top: -200, right: -100, opacity: 0.3, background: 'radial-gradient(circle, rgba(108,99,255,0.4) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <AnimatedSection>
            <div className="section-tag" style={{ margin: '0 auto 20px' }}>⚡ Our Services</div>
            <h1 className="heading-lg" style={{ marginBottom: 16 }}>What We <span className="gradient-text">Build for You</span></h1>
            <p style={{ color: '#A8B2D8', fontSize: '1.05rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.75, marginBottom: 32 }}>
              From cutting-edge web development to mobile apps and cloud infrastructure —
              end-to-end digital solutions tailored to your business goals.
            </p>

            {/* Interactive Filters */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 9999,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    background: activeCat === c.id ? 'linear-gradient(135deg, #6C63FF, #00D4FF)' : 'rgba(13,17,39,0.7)',
                    color: activeCat === c.id ? 'white' : '#A8B2D8',
                    border: activeCat === c.id ? '1px solid transparent' : '1px solid rgba(108,99,255,0.25)',
                    boxShadow: activeCat === c.id ? '0 0 20px rgba(108,99,255,0.4)' : 'none',
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Grid */}
      <div className="section-body">
        <div className="container">
          <motion.div layout className="grid-3">
            <AnimatePresence>
              {filtered.map((s, i) => (
                <motion.div
                  key={s.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -8 }}
                  className="glass-card"
                  style={{ padding: '28px 24px', cursor: 'pointer', position: 'relative', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}18`, border: `1px solid ${s.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: 18, flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Space Grotesk,sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: '#A8B2D8', lineHeight: 1.7, marginBottom: 18, flex: 1 }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                    {s.tags.map((tag, ti) => (
                      <span key={ti} style={{ fontSize: '0.68rem', fontWeight: 600, padding: '4px 10px', borderRadius: 9999, color: '#637197', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>{tag}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <AnimatedSection delay={0.2} style={{ marginTop: 64 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, padding: '40px 48px', borderRadius: 20, background: 'rgba(108,99,255,0.07)', border: '1px solid rgba(108,99,255,0.25)' }}>
              <div>
                <h3 className="heading-md" style={{ marginBottom: 6 }}>Need a custom solution?</h3>
                <p style={{ color: '#637197', fontSize: '0.9rem' }}>We build bespoke software tailored to your exact needs.</p>
              </div>
              <Link href="/contact" className="btn-primary" style={{ flexShrink: 0 }}>
                <span>Let&apos;s Talk</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
