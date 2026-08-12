'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection, { StaggerContainer, StaggerItem } from './AnimatedSection';

const industries = [
  {
    id: 'healthcare',
    name: 'Healthcare & Telemedicine',
    icon: '🏥',
    color: '#00D4FF',
    tagline: 'HIPAA-compliant medical portals, patient appointment booking & telemedicine software.',
    features: ['EHR Integration', 'Tele-Consultation', 'Patient Portals', 'Lab Data Sync'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    icon: '🛍️',
    color: '#FF6B6B',
    tagline: 'High-conversion WooCommerce & custom online marketplaces built for peak traffic sales.',
    features: ['WooCommerce & VIP', 'Payment Gateways', 'Inventory Sync', 'Mobile Checkout'],
  },
  {
    id: 'finance',
    name: 'Fintech & Banking',
    icon: '🏦',
    color: '#00FF94',
    tagline: 'Secure web & mobile banking apps, wallet engines, and real-time payment audit trails.',
    features: ['PCI-DSS Security', 'Real-time Analytics', 'Biometric Login', 'API Integrations'],
  },
  {
    id: 'education',
    name: 'EdTech & Learning',
    icon: '🎓',
    color: '#FF9F43',
    tagline: 'Interactive LMS platforms, online testing systems, live classroom video streams & student portals.',
    features: ['Course Builder', 'Live Video Streaming', 'Quiz & Certificate', 'Parent Dashboard'],
  },
  {
    id: 'realestate',
    name: 'Real Estate & PropTech',
    icon: '🏢',
    color: '#6C63FF',
    tagline: 'Property search portals, CRM lead routing, virtual tour showcases & MLS listings.',
    features: ['MLS Data Feed', 'Interactive Maps', 'Virtual Tours', 'Lead Management'],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    icon: '🚚',
    color: '#F953C6',
    tagline: 'Fleet tracking, inventory management, warehouse automation & shipment status mobile apps.',
    features: ['GPS Tracking', 'Dispatcher Portal', 'Driver Mobile App', 'Automated Receipts'],
  },
];

export default function IndustrySolutions() {
  const [activeInd, setActiveInd] = useState('healthcare');

  return (
    <section style={{ padding: '96px 0', position: 'relative', background: '#050714', borderTop: '1px solid rgba(108,99,255,0.1)' }}>
      <div className="container">
        <AnimatedSection style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-tag" style={{ margin: '0 auto 20px' }}>🌐 Tailored Industries</div>
          <h2 className="heading-lg" style={{ marginBottom: 16 }}>
            Solutions Designed for <span className="gradient-text">Your Domain</span>
          </h2>
          <p style={{ color: '#A8B2D8', maxWidth: 600, margin: '0 auto', fontSize: '1rem', lineHeight: 1.75 }}>
            Delivering domain-specific software engineered with industry standards and best practices.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid-3" stagger={0.08}>
          {industries.map(ind => {
            const isActive = ind.id === activeInd;
            return (
              <StaggerItem key={ind.id}>
                <motion.div
                  onClick={() => setActiveInd(ind.id)}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glass-card"
                  style={{
                    padding: '30px 24px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: isActive ? `1px solid ${ind.color}` : '1px solid rgba(108,99,255,0.15)',
                    background: isActive ? `${ind.color}10` : 'rgba(13,17,39,0.7)',
                    boxShadow: isActive ? `0 0 24px ${ind.color}20` : 'none',
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${ind.color}, transparent)` }} />
                  
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `${ind.color}18`, border: `1px solid ${ind.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: 18, flexShrink: 0 }}>
                    {ind.icon}
                  </div>

                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: 10 }}>
                    {ind.name}
                  </h3>

                  <p style={{ fontSize: '0.86rem', color: '#A8B2D8', lineHeight: 1.7, marginBottom: 20, flex: 1 }}>
                    {ind.tagline}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                    {ind.features.map((f, fi) => (
                      <span key={fi} style={{ fontSize: '0.68rem', fontWeight: 600, padding: '4px 10px', borderRadius: 9999, color: '#8B84FF', background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.22)' }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
