'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const aiFintechFeatures = [
  {
    id: 'ai-chatbots',
    title: 'AI & Generative Chatbots',
    desc: 'Intelligent, LLM-powered chatbots trained on enterprise data to automate support, sales, and customer workflows.',
    icon: '🤖',
    color: '#00D4FF',
    tags: ['LLM / OpenAI', 'Custom RAG', 'Python', 'NLP', '24/7 Automation'],
    stat: '85% Cost Reduction',
  },
  {
    id: 'fintech-banking',
    title: 'Fintech & Payment Platforms',
    desc: 'Secure digital banking apps, payment gateway integrations, real-time transaction monitoring, and wallet solutions.',
    icon: '💳',
    color: '#00FF94',
    tags: ['Stripe / PayPal API', 'Biometric Auth', 'PCI-DSS Compliance', 'Real-Time Sync'],
    stat: '99.99% Transaction Security',
  },
  {
    id: 'ai-analytics',
    title: 'Predictive AI Analytics',
    desc: 'Machine learning algorithms that analyze user behavior, predict business trends, and auto-generate actionable insights.',
    icon: '📊',
    color: '#FF9F43',
    tags: ['Predictive ML', 'Data Lakes', 'Real-time Dashboards', 'Auto-Reporting'],
    stat: '10x Faster Decisioning',
  },
  {
    id: 'enterprise-erp',
    title: 'Custom Enterprise ERP & CRM',
    desc: 'Bespoke administrative dashboards, inventory control, automated invoicing, and multi-tenant SaaS architectures.',
    icon: '⚡',
    color: '#6C63FF',
    tags: ['Laravel / Node.js', 'React Dashboards', 'Multi-tenant SaaS', 'Role Auth'],
    stat: '3x Workflow Efficiency',
  },
];

export default function AiFintechSection() {
  const [activeId, setActiveId] = useState('ai-chatbots');
  const selected = aiFintechFeatures.find(f => f.id === activeId)!;

  return (
    <section style={{ padding: '96px 0', position: 'relative', background: 'linear-gradient(180deg, #0A0E21 0%, #050714 100%)', overflow: 'hidden' }}>
      {/* Background Orbs */}
      <div className="orb" style={{ top: '20%', left: -150, width: 500, height: 500, opacity: 0.25, background: 'radial-gradient(circle, rgba(0,212,255,0.4) 0%, transparent 70%)' }} />
      <div className="orb" style={{ bottom: '10%', right: -150, width: 500, height: 500, opacity: 0.2, background: 'radial-gradient(circle, rgba(0,255,148,0.3) 0%, transparent 70%)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <AnimatedSection style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-tag" style={{ margin: '0 auto 20px' }}>🚀 Next-Gen Tech</div>
          <h2 className="heading-lg" style={{ marginBottom: 16 }}>
            AI &amp; Enterprise <span className="gradient-text">Software Engineering</span>
          </h2>
          <p style={{ color: '#A8B2D8', maxWidth: 620, margin: '0 auto', fontSize: '1rem', lineHeight: 1.75 }}>
            Empowering organizations with artificial intelligence, secure fintech systems, and automated cloud software.
          </p>
        </AnimatedSection>

        <div className="two-col" style={{ alignItems: 'stretch' }}>
          {/* Left Column — Selector Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {aiFintechFeatures.map(item => {
              const isActive = item.id === activeId;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  whileHover={{ x: 6 }}
                  className="glass-card"
                  style={{
                    padding: '20px 24px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    border: isActive ? `1px solid ${item.color}` : '1px solid rgba(108,99,255,0.15)',
                    background: isActive ? `${item.color}12` : 'rgba(13,17,39,0.6)',
                    boxShadow: isActive ? `0 0 24px ${item.color}20` : 'none',
                    transition: 'all 0.3s',
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${item.color}20`, border: `1px solid ${item.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.98rem', color: isActive ? 'white' : '#A8B2D8', marginBottom: 2 }}>
                      {item.title}
                    </h3>
                    <span style={{ fontSize: '0.74rem', color: item.color, fontWeight: 600 }}>{item.stat}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column — Active Detail Card */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="glass-card"
            style={{
              padding: '36px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: `1px solid ${selected.color}50`,
              background: 'rgba(13,17,39,0.85)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200, background: `radial-gradient(circle, ${selected.color}25 0%, transparent 70%)`, pointerEvents: 'none' }} />

            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 9999, background: `${selected.color}15`, border: `1px solid ${selected.color}35`, fontSize: '0.78rem', fontWeight: 700, color: selected.color, marginBottom: 20 }}>
                <span>{selected.icon}</span>
                <span>{selected.stat}</span>
              </div>

              <h3 className="heading-md" style={{ marginBottom: 16, fontSize: '1.4rem', color: 'white' }}>
                {selected.title}
              </h3>

              <p style={{ color: '#A8B2D8', fontSize: '0.94rem', lineHeight: 1.8, marginBottom: 28 }}>
                {selected.desc}
              </p>

              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#637197', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 12 }}>Key Tech Capabilities</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selected.tags.map((t, ti) => (
                    <span key={ti} style={{ fontSize: '0.78rem', fontWeight: 600, padding: '6px 14px', borderRadius: 9999, color: 'white', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.82rem', color: '#637197' }}>Enterprise Ready</span>
              <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 700, color: selected.color, textDecoration: 'none' }}>
                <span>Inquire Custom Build</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
