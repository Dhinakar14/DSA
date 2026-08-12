'use client';

import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const securityBadges = [
  { icon: '🔒', title: 'Bank-Grade Security', desc: 'End-to-end SSL/TLS encryption, OAuth 2.0 auth & multi-factor verification.', color: '#00FF94' },
  { icon: '☁️', title: '99.99% Cloud Uptime', desc: 'Auto-scaling AWS & GCP cloud server architecture with high availability.', color: '#00D4FF' },
  { icon: '🛡️', title: 'ISO & Compliance Ready', desc: 'Built adhering to GDPR, HIPAA, PCI-DSS & OWASP Top 10 security standards.', color: '#FF9F43' },
  { icon: '🚀', title: 'CI/CD Automated Deploy', desc: 'Automated testing suites and continuous integration for zero-downtime releases.', color: '#6C63FF' },
];

export default function SecurityCompliance() {
  return (
    <section style={{ padding: '80px 0', position: 'relative', background: 'linear-gradient(180deg, #0A0E21 0%, #050714 100%)' }}>
      <div className="container">
        <AnimatedSection style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="section-tag" style={{ margin: '0 auto 20px' }}>🔐 Enterprise Trust</div>
          <h2 className="heading-lg" style={{ marginBottom: 16 }}>
            Security, Speed &amp; <span className="gradient-text">Uncompromising Reliability</span>
          </h2>
          <p style={{ color: '#A8B2D8', maxWidth: 580, margin: '0 auto', fontSize: '0.98rem', lineHeight: 1.75 }}>
            Every codebase we engineer is tested, encrypted, and backed by robust enterprise infrastructure.
          </p>
        </AnimatedSection>

        <div className="grid-4">
          {securityBadges.map((badge, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="glass-card"
              style={{ padding: '26px 20px', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `${badge.color}15`, border: `1px solid ${badge.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 16 }}>
                {badge.icon}
              </div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.96rem', color: 'white', marginBottom: 8 }}>
                {badge.title}
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#A8B2D8', lineHeight: 1.65 }}>
                {badge.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
